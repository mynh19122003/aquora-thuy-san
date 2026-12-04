#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
flutter test tool/phuong_an/chup_phuong_an_test.dart --update-goldens "$@"
