// Cầu nối cho `flutter drive`: chạy bộ test tích hợp trên bản đã build sẵn (profile) ở máy ảo/thiết bị yếu.
// Xem tool/test-android.sh.
import 'package:integration_test/integration_test_driver.dart';

// Máy ảo đồ hoạ phần mềm có thể chạy chậm hơn giới hạn 20 phút mặc định.
Future<void> main() => integrationDriver(timeout: const Duration(minutes: 45));
