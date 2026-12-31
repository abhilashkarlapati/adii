param(
  [int]$Port = 8080,
  [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = "Stop"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
  ".woff2" = "font/woff2"
}

$rootFull = [System.IO.Path]::GetFullPath($Root)
$listeners = @()
$v4 = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$v4.Start()
$listeners += $v4
try {
  $v6 = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::IPv6Loopback, $Port)
  $v6.Start()
  $listeners += $v6
} catch {
  # IPv6 loopback optional
}

Write-Output "Atelier Aurelia live server running at http://localhost:$Port/ (and http://127.0.0.1:$Port/)"
Write-Output "Serving files from: $rootFull"

try {
  while ($true) {
    $handled = $false
    foreach ($listener in $listeners) {
      if (-not $listener.Pending()) { continue }
      $handled = $true
      $client = $listener.AcceptTcpClient()
      try {
        $client.ReceiveTimeout = 5000
        $client.SendTimeout = 5000
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
        $requestLine = $reader.ReadLine()

        if ([string]::IsNullOrWhiteSpace($requestLine)) {
          continue
        }

        # Drain remaining request headers
        while ($true) {
          $headerLine = $reader.ReadLine()
          if ([string]::IsNullOrEmpty($headerLine)) { break }
        }

        $parts = $requestLine.Split(" ")
        $method = if ($parts.Length -ge 1) { $parts[0] } else { "GET" }
        $rawPath = if ($parts.Length -ge 2) { $parts[1] } else { "/" }
        $urlPath = ($rawPath -split "\?")[0]
        $urlPath = [System.Uri]::UnescapeDataString($urlPath)

        if ($urlPath -eq "/") {
          $urlPath = "/index.html"
        }

        $relativePath = $urlPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
        $candidatePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($rootFull, $relativePath))

        if (-not $candidatePath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
          $body = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
          $respHeader = "HTTP/1.1 403 Forbidden`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($respHeader)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($body, 0, $body.Length)
        } elseif (Test-Path -LiteralPath $candidatePath -PathType Leaf) {
          $ext = [System.IO.Path]::GetExtension($candidatePath).ToLowerInvariant()
          $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
          $body = [System.IO.File]::ReadAllBytes($candidatePath)
          $respHeader = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($respHeader)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          if ($method -ne "HEAD") {
            $stream.Write($body, 0, $body.Length)
          }
        } else {
          $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $respHeader = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($respHeader)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($body, 0, $body.Length)
        }
        $stream.Flush()
      } catch {
        # Ignore transient client disconnects
      } finally {
        $client.Close()
      }
    }
    if (-not $handled) {
      Start-Sleep -Milliseconds 15
    }
  }
} finally {
  foreach ($listener in $listeners) {
    $listener.Stop()
  }
}
