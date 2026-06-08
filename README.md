# Dịch vụ Tang Lễ Tươi Huệ

Mở trang web bằng liên kết sau:

- [Mở trang chủ](file:///C:/Users/Cu%E1%BB%91ng/Documents/web%20dicvutangleHT/index.html)

Hoặc mở tệp `index.html` trực tiếp trong trình duyệt của bạn.

## Liên hệ nhanh
- Điện thoại: [0123 456 789](tel:0123456789)
- Email: [info@tuoi-hue.com](mailto:info@tuoi-hue.com)

## Xem trên điện thoại
Nếu điện thoại KHÔNG cùng mạng với máy tính, bạn cần một đường dẫn công khai để khách truy cập.

### Tùy chọn 1: Dùng host miễn phí
- Đăng lên GitHub Pages, Netlify hoặc Vercel.
- Sau khi deploy xong, bạn sẽ có một URL công khai như `https://tenban.github.io/` hoặc `https://ten-du-an.netlify.app/`.

### Tùy chọn 2: Dùng ngrok để chia sẻ tạm thời
1. Chạy server cục bộ trong thư mục dự án:
   - `python -m http.server 8000`
2. Mở ngrok:
   - `ngrok http 8000`
3. Ngrok sẽ cung cấp link công khai, ví dụ `https://abcd1234.ngrok.io`.
4. Gửi link đó cho khách, họ mở được trên điện thoại mọi nơi.

### Tùy chọn 3: Nếu cùng mạng nội bộ
1. Chạy server cục bộ trong thư mục dự án, ví dụ:
   - `python -m http.server 8000`
   - hoặc dùng Live Server trong VS Code.
2. Tìm IP máy tính của bạn trên mạng nội bộ.
3. Gửi cho khách đường dẫn:
   - `http://<IP-máy-bạn>:8000/`
   - hoặc `http://<IP-máy-bạn>:5500/` nếu dùng Live Server.

> Nếu cần, mở `mobile-link.html` và gửi tệp này cho khách để họ dễ truy cập hơn.
