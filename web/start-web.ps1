$log = "D:\antigravity work\HostelOS AI\web\server.log"
$dir = "D:\antigravity work\HostelOS AI\web"
Set-Location $dir
"C:\Program Files\nodejs\npm.cmd" run dev *>> $log
