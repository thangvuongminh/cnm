# Handyman React (đã chuyển HTML/JS thành React JSX)

- Mỗi file HTML gốc -> **1 component React (JSX)**, không dùng dangerouslySetInnerHTML.
- CSS gốc được nạp toàn cục qua `<link>` trong `index.html` nên **giữ nguyên giao diện**.
- JS gốc của từng trang được nạp **khi component mount** bằng hook `useLegacyScripts([...])` (đảm bảo tính năng cũ hoạt động trong khi bạn migrate dần sang React).
- Đã thêm 2 form (react-hook-form):
  - `/dang-ky` (Tên, Email, Mật khẩu, Tiền hiện có, Địa chỉ)
  - `/dang-nhap`

## Chạy dự án
```bash
npm i
npm run dev
```

## Ghi chú
- Đã chuyển `class`->`className`, `for`->`htmlFor`, chuẩn hoá `style` inline, self-close thẻ void.
- Đường dẫn `src/href` tương đối đã chuẩn hoá thành đường dẫn tuyệt đối bắt đầu bằng `/` trỏ tới `/public`.
- Route giữ cả bản `/xyz.html` và bản rút gọn `/xyz`.
