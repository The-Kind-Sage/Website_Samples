# Start MongoDB on Windows (run PowerShell as Administrator for the service method)
$service = Get-Service -Name MongoDB -ErrorAction SilentlyContinue

if ($service) {
    if ($service.Status -ne 'Running') {
        Write-Host 'Starting MongoDB Windows service...'
        try {
            Start-Service MongoDB
            Write-Host 'MongoDB service started.' -ForegroundColor Green
            exit 0
        } catch {
            Write-Host "Could not start service (run as Administrator): $($_.Exception.Message)" -ForegroundColor Yellow
        }
    } else {
        Write-Host 'MongoDB service is already running.' -ForegroundColor Green
        exit 0
    }
}

$mongod = 'C:\Program Files\MongoDB\Server\8.3\bin\mongod.exe'
$config = 'C:\Program Files\MongoDB\Server\8.3\bin\mongod.cfg'

if (-not (Test-Path $mongod)) {
    Write-Host 'mongod.exe not found. Install MongoDB or update paths in this script.' -ForegroundColor Red
    exit 1
}

if (Get-Process mongod -ErrorAction SilentlyContinue) {
    Write-Host 'mongod is already running.' -ForegroundColor Green
    exit 0
}

Write-Host 'Starting mongod in background...'
Start-Process -FilePath $mongod -ArgumentList "--config", $config -WindowStyle Hidden
Start-Sleep -Seconds 3

if (Test-NetConnection 127.0.0.1 -Port 27017 -WarningAction SilentlyContinue | Select-Object -ExpandProperty TcpTestSucceeded) {
    Write-Host 'MongoDB is listening on mongodb://127.0.0.1:27017' -ForegroundColor Green
} else {
    Write-Host 'Failed to start. Check: D:\Program Files\MongoDB\Server\8.3\log\mongod.log' -ForegroundColor Red
    exit 1
}
