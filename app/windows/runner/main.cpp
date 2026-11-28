#include <flutter/dart_project.h>
#include <flutter/flutter_view_controller.h>
#include <windows.h>

#include "flutter_window.h"
#include "utils.h"

int APIENTRY wWinMain(_In_ HINSTANCE instance, _In_opt_ HINSTANCE prev,
                      _In_ wchar_t *command_line, _In_ int show_command) {
  // Attach to console when present (e.g., 'flutter run') or create a
  // new console when running with a debugger.
  if (!::AttachConsole(ATTACH_PARENT_PROCESS) && ::IsDebuggerPresent()) {
    CreateAndAttachConsole();
  }

  // Initialize COM, so that it is available for use in the library and/or
  // plugins.
  ::CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);

  flutter::DartProject project(L"data");

  std::vector<std::string> command_line_arguments =
      GetCommandLineArguments();

  project.set_dart_entrypoint_arguments(std::move(command_line_arguments));

  FlutterWindow window(project);
  // Mở cửa sổ 1200x820 (đơn vị logic, tự nhân theo DPI) ở giữa vùng làm việc của màn hình chính.
  RECT work;
  ::SystemParametersInfo(SPI_GETWORKAREA, 0, &work, 0);
  const UINT dpi = ::GetDpiForSystem();
  const int width = 1200, height = 820;
  const int left = work.left + (work.right - work.left - MulDiv(width, dpi, 96)) / 2;
  const int top = work.top + (work.bottom - work.top - MulDiv(height, dpi, 96)) / 2;
  Win32Window::Point origin(MulDiv(left > 0 ? left : 0, 96, dpi), MulDiv(top > 0 ? top : 0, 96, dpi));
  Win32Window::Size size(width, height);
  if (!window.Create(L"T\u00f4m C\u00e1 Kho\u1ebb", origin, size)) {
    return EXIT_FAILURE;
  }
  window.SetQuitOnClose(true);

  ::MSG msg;
  while (::GetMessage(&msg, nullptr, 0, 0)) {
    ::TranslateMessage(&msg);
    ::DispatchMessage(&msg);
  }

  ::CoUninitialize();
  return EXIT_SUCCESS;
}
