# Hẻm 27 • Mì Meo

02:17, Sài Gòn. Khách quen đội mưa ghé quán, đầu bếp đang vớt mì, còn ông chủ thì ngủ trên mái.

[**Mở quán 3D trên trình duyệt**](https://ido241117.github.io/hem-27-mi-meo/) · [Tải trọn bộ](https://github.com/ido241117/hem-27-mi-meo/releases/latest/download/Hem-27-Mi-Meo.zip)

[![Quán Mì Meo giữa đêm mưa Sài Gòn](cover.jpg)](https://ido241117.github.io/hem-27-mi-meo/)

## Vào quán

Mở **index.html** bằng Chrome hoặc Edge có WebGL 2. Tệp này chạy ngoại tuyến, có thể chép riêng sang máy khác. Nhấn **M** để nghe nhạc và tiếng mưa.

Kéo để xoay góc máy. Cuộn chuột hoặc chụm hai ngón để thu phóng. Chọn lại góc đang xem để đưa máy về vị trí ban đầu.

- Chạm vào đầu bếp hoặc tô mì để gọi món.
- Chạm vào mèo cam trên mái, khách áo mưa vàng hoặc chiếc xe bên hiên.
- Dùng phím **1–4** để chuyển giữa toàn cảnh, bếp mì, mái quán và góc xe.
- Dùng **R** để bật tắt mưa, **P** để lưu ảnh PNG, **H** để ẩn hiện giao diện và **F** để chuyển chế độ toàn màn hình.

## Các bản xuất

| Tệp | Nội dung |
| --- | --- |
| [Mi-Meo.mp4](https://github.com/ido241117/hem-27-mi-meo/releases/latest/download/Mi-Meo.mp4) | Phim 24 giây, 1920 × 1080, 24 hình/giây, âm thanh stereo |
| [Mi-Meo-4K.jpg](https://github.com/ido241117/hem-27-mi-meo/releases/latest/download/Mi-Meo-4K.jpg) | Ảnh 3840 × 2160 |
| [Mi-Meo.glb](https://github.com/ido241117/hem-27-mi-meo/releases/latest/download/Mi-Meo.glb) | Mô hình tĩnh của quán trên đế gạch, kèm vật liệu và bảng hiệu. Trong Blender, chọn File → Import → glTF 2.0. Hãy thêm ánh sáng theo ý thích. |

Bản HTML chứa hoạt ảnh, âm thanh, phông thành phố, mưa và phản chiếu theo góc nhìn. Bản GLB tập trung vào các vật thể 3D để bạn có thể chỉnh sửa độc lập.

## Dựng lại từ mã nguồn

Mã nguồn nằm trong thư mục src. Dùng Node.js và chạy `npm ci` rồi `npm run build` để tạo lại index.html. Mở trực tiếp index.html đã có sẵn nếu chỉ muốn xem.

Các lệnh dưới đây dùng Chrome đã cài trên máy. Lệnh xuất phim cần thêm FFmpeg. Mỗi lệnh xuất sẽ ghi lại tệp kết quả tương ứng.

- `npm test` kiểm tra tương tác ngoại tuyến.
- `node test/export.cjs` tạo GLB và kiểm tra bằng glTF Validator.
- `node test/open-model.cjs` mở lại GLB và lưu ảnh kiểm tra.
- `node test/poster.cjs` dựng ảnh 4K.
- `node test/film.cjs` dựng phim từ năm góc quay và kết xuất nhạc bằng Web Audio.

Cảnh được dựng bằng Three.js. Ba phông chữ dùng trong tác phẩm là Be Vietnam Pro, Anton và Baloo 2. Nội dung giấy phép thư viện và phông chữ được nhúng trong index.html.
