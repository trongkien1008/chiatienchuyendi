# Chia tiền

Web app một trang để nhóm đi du lịch ghi khoản chi và chia tiền sau chuyến đi.

- Thêm thành viên, ghi từng khoản chi (chia đều hoặc tự nhập số tiền từng người)
- Xem số dư từng người, ngân sách và thống kê theo danh mục
- Gợi ý ai chuyển cho ai với số lần chuyển ít nhất
- Dữ liệu lưu trong trình duyệt (localStorage)
- Xuất / nhập file `.ntk` để sao lưu hoặc chuyển sang điện thoại khác (xuất file cần mở bản chạy riêng, không phải khung xem trước của Claude)
- Tải ảnh PNG danh sách khoản chi và bảng chia tiền
- Tạo mã QR chuyển khoản VietQR (chọn ngân hàng, số tài khoản, số tiền, nội dung); lưu tài khoản từng thành viên để tự điền sẵn
- Chia sẻ giữa các máy bằng mã chuyến đi

Không cần build: mở `index.html` trực tiếp hoặc bật GitHub Pages cho nhánh `main`.

## Bản Android (APK)

App được đóng gói bằng [Capacitor](https://capacitorjs.com). GitHub Actions tự build mỗi khi `index.html` thay đổi (hoặc chạy tay ở tab Actions, workflow "Build APK Android").

- Tải file `chia-tien.apk` ở mục **Releases** (bản `apk-moi-nhat`), hoặc ở phần Artifacts của lần chạy workflow.
- Cài trên Android: mở file, cho phép cài từ nguồn này. Đây là bản debug, chưa lên Google Play.
- App chạy offline hoàn toàn. Xuất ảnh và file `.ntk` sẽ mở bảng chia sẻ của Android để lưu hoặc gửi.

Build thủ công (cần JDK 17 và Android SDK):

```bash
npm install
npm run build:www
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
