// Cầu nối cho `flutter drive`: chạy bộ test tích hợp trên bản đã build sẵn (profile) ở máy ảo/thiết bị yếu.
// Xem tool/test-android.sh.
import 'package:integration_test/integration_test_driver.dart';

Future<void> main() => integrationDriver();
