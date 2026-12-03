# Script tạo khung cũ, không dùng nữa. Khung Android, iOS và Windows đã có sẵn trong Git.
# Để tạo bộ cài Windows, xem docs/HUONG-DAN-BUILD-WINDOWS.md.
# flutter create không ghi đè code đã có trong lib/ và test/.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding $false

flutter create --org vn.aquora --project-name aquora_app --platforms android,ios,windows .
if ($LASTEXITCODE) { throw 'flutter create lỗi' }

# Android: quyền Internet cho bản phát hành (bản debug có sẵn) và tên hiển thị.
$manifest = Join-Path $PWD 'android/app/src/main/AndroidManifest.xml'
$x = [IO.File]::ReadAllText($manifest)
if ($x -notmatch 'android.permission.INTERNET') {
  $x = ([regex]'<application').Replace($x, "<uses-permission android:name=`"android.permission.INTERNET`"/>`n    <application", 1)
}
[IO.File]::WriteAllText($manifest, $x, $utf8)

# iOS: lời xin quyền camera và thư viện ảnh (bắt buộc, thiếu là app bị thoát khi mở camera).
$plist = Join-Path $PWD 'ios/Runner/Info.plist'
$y = [IO.File]::ReadAllText($plist)
if ($y -notmatch 'NSCameraUsageDescription') {
  $add = "<dict>`n`t<key>NSCameraUsageDescription</key>`n`t<string>Chụp ảnh tôm, cá và nước ao để chẩn đoán.</string>`n`t<key>NSPhotoLibraryUsageDescription</key>`n`t<string>Chọn ảnh có sẵn để chẩn đoán.</string>"
  $y = ([regex]'<dict>').Replace($y, $add, 1)
}
[IO.File]::WriteAllText($plist, $y, $utf8)

flutter pub get
flutter test
Write-Host ''
Write-Host 'Xong. Cắm điện thoại Android (bật Gỡ lỗi USB) rồi chạy:  flutter run'
