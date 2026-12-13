# Donkden 90k Acres

**Ninety Thousand Acres · Chín Vạn Mẫu — Bilingual Tactical Codex (EN / VI)**

Web app tra cứu chiến thuật & giám định trang bị cho tựa game **Ninety Thousand Acres** (**Chín Vạn Mẫu**), được xây dựng hoàn toàn mới với giao diện War-Room song ngữ **Tiếng Việt / English / Song ngữ (VI + EN)** chuẩn theo tên binh chủng, vũ khí, exclusive và chính sách trong game.

- **Live Web App (GitHub Pages):** https://cosmicvn-blip.github.io/Donkden-90k-Acres/

## Tính năng chính / Key Features

1. **Chọn 3 Binh Chủng (`3-Pick Assistant`)**: So sánh 3 binh chủng ngẫu nhiên đầu trận / khi lên cấp (Vũ khí chuyên biệt, dòng rèn bắt buộc, đồng đội phối hợp, Tướng & Chính sách).
2. **Giám Định 8 Chọn 2 (`8-Pick-2 Smelt Analyzer`)**: Dán ảnh chụp (`Ctrl+V`), tải ảnh OCR (Tesseract cục bộ hoặc tự nhập Gemini API Key), dán chữ Anh/Việt/Trung hoặc bấm icon trong kho 42 trang bị thường để chọn ra 2 dòng tối ưu và tìm trang bị thiếu cần dung luyện bù.
3. **Kho Vũ Khí (`Weapons Codex`)**: Đầy đủ 66 trang bị (24 Exclusive Weapons + 42 Common Equipment) kèm chỉ số, cấp Thợ rèn và kỹ năng riêng.
4. **Binh Chủng (`Soldier Units`)**: Toàn bộ 26 binh chủng (Shield, Spear, Bow, Cavalry, Siege) cùng hướng dẫn build, khắc chế và đội hình.
5. **Chính Sách (`Policies`)**: 47 chính sách xếp hạng `T0 / T1 / T2 / Đặc hóa`.
6. **Chiến Thuật TK (`Tactical Playbook`)**: Lộ trình Ngày 1–3, đội hình ăn đất Địa Ngục 1–2, bảng sản lượng đất, 11 quy tắc chiến trường và bảng tính giây hành quân ↔ máu chòi.

## Chạy nhanh trên Windows (1 click)

Mở thư mục dự án và nhấp đúp vào file:

- `Start-Donkden-90k-Acres.bat`

Hoặc chạy thủ công qua terminal:

```bash
npm install
npm run build
npm run preview
```

## Thống kê lượt truy cập & IP riêng tư (Cloudflare Worker + D1)

Thư mục `tracker-worker/` chứa backend Cloudflare Worker + D1 hoàn toàn miễn phí để ghi nhận **tổng lượt truy cập, IP, quốc gia, thành phố, nhà mạng (ISP)** và hiển thị trên trang `/admin` riêng tư có mật khẩu bảo vệ (`ADMIN_SECRET` lưu bảo mật trên server Cloudflare, không lộ trong repo Public).

1. Nhấp đúp `Deploy-Tracker-Worker.bat` (cần tài khoản Cloudflare miễn phí).
2. Nhập mật khẩu `ADMIN_SECRET` cho trang riêng tư `/admin`.
3. Script sẽ tự tạo D1 database, deploy Worker, cập nhật `VITE_TRACKER_URL` và publish lại GitHub Pages.
4. Truy cập `https://<worker-của-bạn>.workers.dev/admin` để xem toàn bộ lượt truy cập & IP.
   * Mẹo: mở trang web chính kèm `?notrack=1` một lần trên máy/điện thoại của bạn để không tự đếm chính mình.

