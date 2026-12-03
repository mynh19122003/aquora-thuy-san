// Bộ cài Tôm Cá Khoẻ cho Windows: một file .exe chứa sẵn app (app.zip nhúng làm resource).
// Cài cho người dùng hiện tại vào %LOCALAPPDATA%\Programs\TomCaKhoe, không cần quyền quản trị.
// Biên dịch bằng csc của .NET Framework có sẵn trong Windows (xem tool\package_windows.ps1).
// Tham số: /S = cài im lặng (không hiện cửa sổ, không mở app sau khi cài).
using System;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Diagnostics;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Cài đặt Tôm Cá Khoẻ")]
[assembly: AssemblyProduct("Tôm Cá Khoẻ")]
[assembly: AssemblyCompany("Aquora")]
[assembly: AssemblyDescription("Cài đặt Tôm Cá Khoẻ")]

static class Setup
{
    const string AppName = "Tôm Cá Khoẻ";
    const string AppId = "TomCaKhoe";
    const string ExeName = AppId + ".exe";
    const string UninstallKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + AppId;

    static string Dest { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", AppId); } }
    static string Version { get { return Assembly.GetExecutingAssembly().GetName().Version.ToString(3); } }

    [STAThread]
    static int Main(string[] args)
    {
        bool quiet = Array.IndexOf(args, "/S") >= 0 || Array.IndexOf(args, "/s") >= 0;
        if (quiet)
        {
            try { Install(); return 0; }
            catch (Exception e) { Console.Error.WriteLine(e.Message); return 1; }
        }

        Application.EnableVisualStyles();
        var form = new Form
        {
            Text = "Cài đặt " + AppName,
            FormBorderStyle = FormBorderStyle.FixedDialog,
            MaximizeBox = false,
            MinimizeBox = false,
            StartPosition = FormStartPosition.CenterScreen,
            ClientSize = new Size(420, 130),
            Font = new Font("Arial", 10f),
            BackColor = Color.FromArgb(246, 245, 241),
            Icon = Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location),
        };
        var label = new Label { Text = "Đang cài đặt " + AppName + " " + Version + "…", AutoSize = false, Bounds = new Rectangle(24, 26, 372, 24), ForeColor = Color.FromArgb(35, 75, 67) };
        var bar = new ProgressBar { Style = ProgressBarStyle.Marquee, Bounds = new Rectangle(24, 62, 372, 14), MarqueeAnimationSpeed = 30 };
        var note = new Label { Text = "Thư mục: " + Dest, AutoSize = false, Bounds = new Rectangle(24, 90, 372, 20), ForeColor = Color.Gray, Font = new Font("Arial", 8.5f) };
        form.Controls.AddRange(new Control[] { label, bar, note });

        Exception error = null;
        form.Shown += delegate
        {
            var worker = new Thread(() =>
            {
                try { Install(); } catch (Exception e) { error = e; }
                form.BeginInvoke(new Action(form.Close));
            });
            worker.IsBackground = true;
            worker.Start();
        };
        Application.Run(form);

        if (error != null)
        {
            MessageBox.Show("Không cài được " + AppName + ":\n\n" + error.Message, "Cài đặt " + AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
        Process.Start(new ProcessStartInfo(Path.Combine(Dest, ExeName)) { WorkingDirectory = Dest });
        return 0;
    }

    static void Install()
    {
        // Đóng bản đang chạy (khi cài đè bản mới).
        foreach (var p in Process.GetProcessesByName(Path.GetFileNameWithoutExtension(ExeName)))
        {
            try { p.Kill(); p.WaitForExit(3000); } catch { }
        }

        if (Directory.Exists(Dest)) Directory.Delete(Dest, true);
        Directory.CreateDirectory(Dest);
        using (var zipStream = Assembly.GetExecutingAssembly().GetManifestResourceStream("app.zip"))
        using (var zip = new ZipArchive(zipStream, ZipArchiveMode.Read))
        {
            zip.ExtractToDirectory(Dest);
        }

        string exe = Path.Combine(Dest, ExeName);
        string startMenu = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), AppName + ".lnk");
        string desktop = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), AppName + ".lnk");
        CreateShortcut(startMenu, exe);
        CreateShortcut(desktop, exe);

        string uninstall = Path.Combine(Dest, "uninstall.ps1");
        File.WriteAllText(uninstall,
            "$ErrorActionPreference = 'SilentlyContinue'\r\n" +
            "Set-Location $env:TEMP\r\n" +
            "Get-Process " + Path.GetFileNameWithoutExtension(ExeName) + " | Stop-Process -Force\r\n" +
            "Start-Sleep -Milliseconds 500\r\n" +
            "Remove-Item -LiteralPath '" + startMenu.Replace("'", "''") + "', '" + desktop.Replace("'", "''") + "'\r\n" +
            "Remove-Item -LiteralPath 'HKCU:\\" + UninstallKey + "' -Recurse\r\n" +
            "Remove-Item -LiteralPath '" + Dest.Replace("'", "''") + "' -Recurse -Force\r\n",
            new System.Text.UTF8Encoding(true));

        using (var key = Registry.CurrentUser.CreateSubKey(UninstallKey))
        {
            key.SetValue("DisplayName", AppName);
            key.SetValue("DisplayVersion", Version);
            key.SetValue("Publisher", AppName);
            key.SetValue("DisplayIcon", exe);
            key.SetValue("InstallLocation", Dest);
            key.SetValue("UninstallString", "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \"" + uninstall + "\"");
            key.SetValue("NoModify", 1, RegistryValueKind.DWord);
            key.SetValue("NoRepair", 1, RegistryValueKind.DWord);
            key.SetValue("EstimatedSize", (int)(DirSize(new DirectoryInfo(Dest)) / 1024), RegistryValueKind.DWord);
        }
    }

    static void CreateShortcut(string path, string target)
    {
        // WScript.Shell đổi ký tự ngoài bảng mã ANSI (như "ẻ") thành "?" khi lưu, nên tên có dấu bị lỗi
        // "Unable to save shortcut". Lưu bằng tên ASCII tạm trong cùng thư mục rồi đổi sang tên tiếng Việt.
        string temp = Path.Combine(Path.GetDirectoryName(path), "TomCaKhoe-" + Guid.NewGuid().ToString("N") + ".lnk");
        var shellType = Type.GetTypeFromProgID("WScript.Shell");
        dynamic shell = Activator.CreateInstance(shellType);
        dynamic link = shell.CreateShortcut(temp);
        link.TargetPath = target;
        link.WorkingDirectory = Path.GetDirectoryName(target);
        link.IconLocation = target + ",0";
        link.Description = "Chan doan benh va quan ly nuoc nuoi thuy san";
        link.Save();
        if (File.Exists(path)) File.Delete(path);
        File.Move(temp, path);
    }

    static long DirSize(DirectoryInfo d)
    {
        long size = 0;
        foreach (var f in d.GetFiles("*", SearchOption.AllDirectories)) size += f.Length;
        return size;
    }
}
