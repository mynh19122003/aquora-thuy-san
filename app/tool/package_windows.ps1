# Đóng gói app Windows thành 1 file .exe cài đặt để gửi khách.
# Lệnh (từ thư mục app):  powershell -ExecutionPolicy Bypass -File tool\package_windows.ps1
# Kết quả: dist\TomCaKhoe-<phiên bản>-Windows.exe
#
# Bộ cài (tool\installer\Setup.cs) được biên dịch bằng csc của .NET Framework có sẵn trong Windows,
# chứa sẵn app bên trong. Khi chạy: cài vào %LOCALAPPDATA%\Programs\TomCaKhoe, tạo lối tắt Desktop + Start,
# đăng ký gỡ cài đặt trong Settings > Apps. Không cần quyền quản trị, máy khách không cần cài thêm gì.
[CmdletBinding()]
param(
  [string]$ApiBase = 'https://tomcakhoe.onrender.com',
  [switch]$Local
)
$ErrorActionPreference = 'Stop'

$apiUri = $null
if (-not [Uri]::TryCreate($ApiBase, [UriKind]::Absolute, [ref]$apiUri) -or
    $apiUri.Scheme -notin 'http', 'https' -or -not $apiUri.Host -or
    $apiUri.UserInfo -or $apiUri.Query -or $apiUri.Fragment) {
  throw 'Nhập địa chỉ HTTP hoặc HTTPS của máy chủ, ví dụ https://tomcakhoe.onrender.com.'
}
if (($apiUri.IsLoopback -or $apiUri.IdnHost.TrimEnd('.') -ieq 'localhost') -and -not $Local) {
  throw 'Địa chỉ trỏ về máy này. Thêm -Local nếu chỉ build để thử trên máy này.'
}
$ApiBase = $apiUri.AbsoluteUri.TrimEnd('/')

$app = Split-Path $PSScriptRoot -Parent
Set-Location $app

$version = ((Select-String pubspec.yaml -Pattern '^version:\s*([\d.]+)').Matches[0].Groups[1].Value)
$release = Join-Path $app 'build\windows\x64\runner\Release'
$staging = Join-Path $app 'build\windows\installer'
$dist = Join-Path $app 'dist'
$target = Join-Path $dist "TomCaKhoe-$version-Windows.exe"

Write-Host "1/4 Build Windows release $version với máy chủ $ApiBase"
if (Test-Path $release) { Remove-Item $release -Recurse -Force } # bỏ file cũ (ví dụ exe đã đổi tên)
flutter build windows --release "--dart-define=API_BASE=$ApiBase"
if ($LASTEXITCODE -or -not (Test-Path (Join-Path $release 'TomCaKhoe.exe'))) {
  throw 'Build Windows lỗi hoặc không tìm thấy TomCaKhoe.exe.'
}

Write-Host '2/4 Kèm thư viện Visual C++ (máy khách chưa cài vẫn chạy được)'
$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
$vs = & $vswhere -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath
$crt = Get-ChildItem "$vs\VC\Redist\MSVC\*\x64\Microsoft.VC*.CRT" -Directory | Sort-Object FullName | Select-Object -Last 1
if (-not $crt) { throw 'Không tìm thấy thư viện Visual C++ (VC Redist) trong Visual Studio' }
foreach ($dll in 'msvcp140.dll', 'vcruntime140.dll', 'vcruntime140_1.dll') {
  Copy-Item (Join-Path $crt.FullName $dll) $release -Force
}

Write-Host '3/4 Nén app'
if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
New-Item -ItemType Directory -Force $staging, $dist | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::CreateFromDirectory($release, "$staging\app.zip", [IO.Compression.CompressionLevel]::Optimal, $false)

Write-Host '4/4 Biên dịch bộ cài'
[IO.File]::WriteAllText("$staging\Version.cs",
  "[assembly: System.Reflection.AssemblyVersion(`"$version.0`")]`r`n[assembly: System.Reflection.AssemblyFileVersion(`"$version.0`")]`r`n")
$csc = Join-Path ([Runtime.InteropServices.RuntimeEnvironment]::GetRuntimeDirectory()) 'csc.exe'
$fw = [Runtime.InteropServices.RuntimeEnvironment]::GetRuntimeDirectory()
if (Test-Path $target) { Remove-Item $target -Force }
& $csc /nologo /target:winexe /platform:anycpu /optimize+ /codepage:65001 `
  "/out:$target" "/win32icon:$app\windows\runner\resources\app_icon.ico" "/resource:$staging\app.zip,app.zip" `
  /r:System.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll /r:Microsoft.CSharp.dll /r:System.Core.dll `
  "/r:$fw\System.IO.Compression.dll" "/r:$fw\System.IO.Compression.FileSystem.dll" `
  "$app\tool\installer\Setup.cs" "$staging\Version.cs"
if ($LASTEXITCODE -or -not (Test-Path $target)) { throw 'Biên dịch bộ cài lỗi' }

Write-Host ("Xong: {0} ({1:N1} MB)" -f $target, ((Get-Item $target).Length / 1MB))
