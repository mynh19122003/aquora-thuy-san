param([Parameter(Mandatory = $true)][string]$Bundle)

$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:3000'
$exe = Join-Path $Bundle 'Windows\TomCaKhoe.exe'
$log = Join-Path (Split-Path $Bundle) 'launcher.log'
$errors = Join-Path (Split-Path $Bundle) 'launcher-errors.log'

function Start-Bundle {
  Start-Process -FilePath $env:ComSpec -ArgumentList '/d', '/c', 'Chay-Tom-Ca-Khoe.cmd' `
    -WorkingDirectory $Bundle -PassThru -NoNewWindow -RedirectStandardOutput $log -RedirectStandardError $errors
}

function Stop-Bundle($process) {
  if ($process -and -not $process.HasExited) {
    & taskkill.exe /PID $process.Id /T /F | Out-Null
    $null = $process.WaitForExit(10000)
  }
}

function Wait-ForApi($process) {
  for ($attempt = 0; $attempt -lt 30; $attempt++) {
    if ($process.HasExited) { throw 'Cửa sổ khởi động đã thoát.' }
    try { return Invoke-RestMethod "$base/api/health" -TimeoutSec 2 } catch { Start-Sleep -Seconds 1 }
  }
  throw 'Hết thời gian chờ API nội bộ.'
}

$launcher = $null
try {
  if ((Get-Item $exe).VersionInfo.ProductName -ne 'Tôm Cá Khoẻ Nội Bộ') {
    throw 'Ứng dụng chưa có tên Windows riêng để tách vùng lưu thiết lập và phiên đăng nhập.'
  }
  $launcher = Start-Bundle
  $health = Wait-ForApi $launcher
  if (-not $health.ok -or $health.storage -ne 'file' -or $health.ai -or $health.otp -ne 'log') {
    throw 'API chưa chạy đúng cấu hình cục bộ.'
  }

  $catalog = Invoke-RestMethod "$base/api/catalog"
  if ($catalog.diseases.Count -eq 0) { throw 'Thiếu danh mục bệnh.' }
  $adminPage = Invoke-WebRequest "$base/admin.html" -UseBasicParsing
  if ($adminPage.StatusCode -ne 200) { throw 'Trang quản trị chưa mở được.' }

  $app = $null
  for ($attempt = 0; $attempt -lt 15; $attempt++) {
    $app = Get-Process -Name TomCaKhoe -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe }
    if ($app) { break }
    Start-Sleep -Seconds 1
  }
  if (-not $app) { throw 'Ứng dụng Flutter không xuất hiện sau khi khởi động API.' }
  Start-Sleep -Seconds 3
  $app.Refresh()
  if ($app.HasExited) { throw 'Ứng dụng Flutter đã thoát ngay sau khi mở.' }
  Write-Host 'Đạt: mở được ứng dụng Windows và API từ gói ZIP.'

  $keyLine = Get-Content (Join-Path $Bundle '.env.noi-bo') | Where-Object { $_ -like 'ADMIN_PASSWORD=*' }
  if (-not $keyLine) { throw 'Thiếu mật khẩu khởi tạo.' }
  $account = @{ phone = '0900000026'; name = 'Quản trị kiểm thử'; password = [Guid]::NewGuid().ToString('N') }
  $setup = $account.Clone()
  $setup.key = $keyLine.Substring('ADMIN_PASSWORD='.Length)
  $owner = Invoke-RestMethod "$base/api/admin/setup" -Method Post -ContentType 'application/json' -Body ($setup | ConvertTo-Json)
  if ($owner.user.role -ne 'owner') { throw 'Thiết lập quản trị chính không thành công.' }
  Stop-Bundle $launcher
  $launcher = Start-Bundle
  $null = Wait-ForApi $launcher
  $login = Invoke-RestMethod "$base/api/admin/login" -Method Post -ContentType 'application/json' -Body ($account | ConvertTo-Json)
  if ($login.user.role -ne 'owner') { throw 'Không đọc lại được tài khoản sau khi mở lại.' }
  Write-Host 'Đạt: tài khoản quản trị vẫn dùng được sau khi khởi động lại.'
} catch {
  if (Test-Path $log) { Get-Content $log }
  if (Test-Path $errors) { Get-Content $errors }
  throw
} finally {
  Stop-Bundle $launcher
}
