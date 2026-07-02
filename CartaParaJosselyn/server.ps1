Add-Type -AssemblyName System.Net
Add-Type -AssemblyName System.Web

$Port = 8000
$Path = (Get-Location).Path

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://+:$Port/")
$Listener.Start()

Write-Host "========================================" -ForegroundColor Green
Write-Host "Servidor HTTP iniciado" -ForegroundColor Green
Write-Host "URL: http://localhost:$Port" -ForegroundColor Cyan
Write-Host "Sirviendo desde: $Path" -ForegroundColor Yellow
Write-Host "Presiona Ctrl+C para detener" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

try {
    while ($true) {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response

        $RequestPath = $Request.Url.LocalPath
        if ($RequestPath -eq "/") {
            $RequestPath = "/index.html"
        }

        $FilePath = Join-Path $Path $RequestPath.TrimStart('/')
        
        if ((Test-Path $FilePath) -and (Get-Item $FilePath).PSIsContainer -eq $false) {
            $FileContent = [System.IO.File]::ReadAllBytes($FilePath)
            
            # Determinar el tipo de contenido
            $Extension = [System.IO.Path]::GetExtension($FilePath).ToLower()
            $ContentType = switch ($Extension) {
                ".html" { "text/html; charset=utf-8" }
                ".css" { "text/css" }
                ".js" { "application/javascript" }
                ".json" { "application/json" }
                ".png" { "image/png" }
                ".jpg" { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".gif" { "image/gif" }
                ".svg" { "image/svg+xml" }
                ".ico" { "image/x-icon" }
                default { "application/octet-stream" }
            }
            
            $Response.ContentType = $ContentType
            $Response.ContentLength64 = $FileContent.Length
            $Response.OutputStream.Write($FileContent, 0, $FileContent.Length)
            $Response.StatusCode = 200
            
            Write-Host "[$([DateTime]::Now.ToString('HH:mm:ss'))] 200 GET $RequestPath" -ForegroundColor Green
        }
        else {
            $Response.StatusCode = 404
            $ErrorMessage = "404 - Archivo no encontrado: $RequestPath"
            $ErrorBytes = [System.Text.Encoding]::UTF8.GetBytes($ErrorMessage)
            $Response.OutputStream.Write($ErrorBytes, 0, $ErrorBytes.Length)
            
            Write-Host "[$([DateTime]::Now.ToString('HH:mm:ss'))] 404 GET $RequestPath" -ForegroundColor Red
        }
        
        $Response.OutputStream.Close()
    }
}
finally {
    $Listener.Stop()
    Write-Host ""
    Write-Host "Servidor detenido" -ForegroundColor Yellow
}
