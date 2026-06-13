$tempCacheDir = "C:\Users\abhin\AppData\Local\Temp\.next-hostelos"
$localNextDir = "D:\antigravity work\HostelOS AI\web\.next"
$localNodeModules = "D:\antigravity work\HostelOS AI\web\node_modules"

# Stop any existing process on port 3000
$portProcess = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique -ErrorAction SilentlyContinue
if ($portProcess) {
    Write-Host "Stopping process $portProcess on port 3000..."
    Stop-Process -Id $portProcess -Force
}

# Remove existing local .next directory/link
if (Test-Path $localNextDir) {
    $item = Get-Item $localNextDir
    if ($item.Attributes -match "ReparsePoint") {
        Write-Host "Removing existing .next junction..."
        [System.IO.Directory]::Delete($localNextDir)
    } else {
        Write-Host "Removing existing local .next folder..."
        Remove-Item -Path $localNextDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# Ensure temp directory exists
if (!(Test-Path $tempCacheDir)) {
    New-Item -ItemType Directory -Path $tempCacheDir -Force
}

# Ensure nested node_modules link exists inside the temp directory
$tempNodeModules = Join-Path $tempCacheDir "node_modules"
if (!(Test-Path $tempNodeModules)) {
    Write-Host "Creating nested node_modules junction..."
    cmd /c mklink /j `"$tempNodeModules`" `"$localNodeModules`"
}

# Create the .next junction pointing to the fast SSD temp cache
Write-Host "Creating .next junction pointing to $tempCacheDir..."
cmd /c mklink /j `"$localNextDir`" `"$tempCacheDir`"

# Run development server
npm run dev
