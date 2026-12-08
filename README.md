# Portfolio Intern

Portfolio cá nhân sử dụng React, TypeScript, Vite, Tailwind CSS và Three.js.

## Chạy trên máy (không cần Docker)

Yêu cầu Node.js phù hợp với dependencies trong lockfile; máy hiện có Node.js 22.22.3 và npm 11.21.3.

Mở PowerShell tại thư mục dự án:

```powershell
cd 'D:\Gia Bảo JS\Portfolio_Intern'
npm ci
npm run dev
```

Truy cập <http://127.0.0.1:5173>. Vite tự cập nhật trang khi sửa mã nguồn. Nhấn `Ctrl+C` trong terminal để dừng.

Dự án hiện không cần backend, cơ sở dữ liệu hoặc file `.env` để chạy local. Biến `PORT` trong `.env.example` dành cho Docker Compose, không cấu hình cổng Vite. Một số nội dung như ảnh đại diện và mô hình nhúng Sketchfab cần kết nối Internet.

## Build và xem thử bản build

```powershell
npm run build
npm run preview
```

Truy cập <http://127.0.0.1:4173>. Kết quả build nằm trong thư mục `dist/`. Lệnh preview dùng để kiểm tra bản build trên máy; khi triển khai thực tế, dùng dịch vụ phục vụ file tĩnh.

## Các lệnh khác

```powershell
npm run lint
```

Nếu cổng đang được sử dụng, dừng tiến trình cũ hoặc đổi giá trị `--port` trong scripts ở `package.json`. Sau khi thay đổi dependencies hoặc lấy phiên bản mới của lockfile, chạy lại `npm ci`.

## Deploy lên Vercel qua GitHub

1. Đăng nhập https://vercel.com bằng tài khoản GitHub.
2. Chọn **Add New → Project**, import `Giabao96206/Portfolio_Intern`.
3. Chọn nhánh production `main`, Root Directory để mặc định (gốc repo).
4. Kiểm tra Framework **Vite**, Node.js **22.x**, Install Command `npm ci`, Build Command `npm run build`, Output Directory `dist`.
5. Dự án hiện không cần thêm biến môi trường. Nhấn **Deploy** và chờ trạng thái **Ready**.
6. Mở địa chỉ `.vercel.app` mà Vercel cấp để kiểm tra chuyển ngôn ngữ, sáng/tối và ảnh dự án.

File `vercel.json` đã khai báo cấu hình build và fallback cho SPA. Commit toàn bộ mã nguồn và `public/projects`; `dist`, `node_modules`, `.vercel`, `.env` và thư mục nghiên cứu `*.local` được bỏ qua bởi Git.

Sau khi kết nối GitHub, push thay đổi lên `main` sẽ tự kích hoạt deployment mới. Không cần chạy `npm run dev` trên Vercel và không cần Docker.

Lưu ý: form liên hệ hiện chưa kết nối dịch vụ gửi email; liên kết email trực tiếp vẫn sử dụng được. Ảnh đại diện và mô hình Sketchfab cần kết nối đến dịch vụ bên ngoài.

## Ảnh xem trước khi chia sẻ link

HTML ban đầu có Open Graph và Twitter Card: tên, mô tả portfolio và ảnh `public/social-preview.jpg` (1200 × 630). Bot lấy preview có thể đọc các thẻ này mà không cần chạy React. Preview mặc định dùng tiếng Việt; lựa chọn ngôn ngữ trên trang vẫn hoạt động độc lập.

Khi build trên Vercel, URL tuyệt đối của trang và ảnh được lấy từ biến hệ thống `VERCEL_PROJECT_PRODUCTION_URL` (hoặc biến có tiền tố `VITE_`). Nếu dùng tên miền riêng hoặc hosting khác, đặt biến `SITE_URL=https://ten-mien-cua-ban` rồi build lại. Khi chưa có cấu hình tên miền, bản local dùng `http://127.0.0.1:5173`.

Ứng dụng nhắn tin có thể lưu cache preview của link đã gửi trước đó; sau deployment mới, cần yêu cầu nền tảng lấy lại thông tin hoặc thử chia sẻ URL với query mới, ví dụ `?share=2`. Việc hiển thị preview còn phụ thuộc cài đặt của ứng dụng nhận link.
