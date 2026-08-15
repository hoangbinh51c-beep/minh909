# Website giới thiệu thương hiệu Gia Vị Quality

Một trang web giới thiệu (one-page, tiếng Việt) mang đúng nhận diện của fanpage: nền kem ngà, xanh lá đậm, chữ và hoạ tiết vàng gold, sao 5 cánh, sóng lượn vàng. Không hiển thị giá sản phẩm.

## Nội dung trang (cuộn dọc, một trang)

1. **Header** — logo chữ "Gia Vị Quality", menu: Giới thiệu · Sản phẩm · Cam kết · Đánh giá · Liên hệ. Nút "Nhắn tin Fanpage".
2. **Hero** — dải nền kem với sóng vàng/xanh, tiêu đề "Gia Vị Quality" (chữ ký viết tay + chữ khối gold), khẩu hiệu "Cam kết chất lượng – Trọn vẹn niềm tin", phụ đề "Chuyên Gia Vị – Giò Chả – Nem Chua – Đặc Sản", 5 sao vàng, nút dẫn tới fanpage.
3. **4 giá trị** (đúng như ảnh bìa) — Nguyên liệu sạch · Chất lượng kiểm định · Giao hàng toàn quốc · Khách hàng tin tưởng, dạng huy hiệu tròn viền vàng.
4. **Giới thiệu** — câu chuyện thương hiệu, sự uy tín, chuyên nghiệp; nhấn mạnh "Tất cả sản phẩm đều được hướng dẫn cách làm chi tiết".
5. **Sản phẩm** — lưới thẻ, mỗi thẻ có tên + mô tả ngắn, **không có giá**: Gia vị tổng hợp, Nem chua, Nem rán, Jăm-bông, Lạp xưởng tươi, Ủ muối, Dồi sụn, Xúc xích, Giò chả, và các gia vị nổi bật khác. Ảnh minh hoạ được tạo theo tông màu thương hiệu.
6. **Cam kết / Quy trình** — vì sao nên chọn, kèm dòng "Hỗ trợ hướng dẫn cách làm cho mọi sản phẩm".
7. **Thanh chạy đánh giá** (cuối trang) — 50 đánh giá 5 sao của khách, tên Việt, nội dung khen sản phẩm và khen page đẹp/uy tín; chạy ngang liên tục thành 2 hàng ngược chiều, dừng khi rê chuột.
8. **Liên hệ / CTA cuối** — nút lớn dẫn tới fanpage Facebook (mở tab mới), kèm ghi chú tư vấn qua tin nhắn.
9. **Footer** — logo, slogan, link fanpage, bản quyền.

## Thiết kế

- Màu: xanh lá đậm `#0e3b23`, vàng gold `#c9a227`/`#f0d78c`, nền kem `#f7f3e8`, đỏ ớt làm điểm nhấn nhỏ.
- Chữ: font script cho tên thương hiệu (Playfair Display Italic / Great Vibes), font đậm nén cho tiêu đề (Oswald/Anton) đúng kiểu chữ trên ảnh bìa, body dùng Be Vietnam Pro (hỗ trợ tiếng Việt đầy đủ).
- Hoạ tiết: viền vàng mảnh, sóng SVG vàng–xanh, lá xanh mờ ở góc, dải sao 5 cánh.
- Responsive mobile-first, hiệu ứng chuyển động nhẹ nhàng (fade-in khi cuộn).

## Kỹ thuật

- TanStack Start, toàn bộ nội dung ở `src/routes/index.tsx` + các component trong `src/components/`.
- Design tokens (màu, radius, font) khai báo trong `src/styles.css` theo Tailwind v4; font nạp bằng `<link>` trong `__root.tsx`.
- 50 đánh giá lưu trong file dữ liệu tĩnh `src/data/reviews.ts`; marquee bằng CSS animation (không cần backend).
- SEO: title/description/og riêng cho trang chủ, JSON-LD Organization, ảnh có alt.
- Ảnh sản phẩm/hero sinh bằng AI theo tông thương hiệu, lưu qua Lovable Assets.
- Chưa bật Lovable Cloud vì trang chỉ giới thiệu, không cần cơ sở dữ liệu. Nếu sau này muốn khách gửi đánh giá trực tiếp trên web thì bật Cloud và thêm bảng lưu đánh giá.
- Sau khi hoàn thiện: bấm Publish, rồi kết nối GitHub trong Project Settings để tự đưa mã nguồn lên GitHub và deploy Cloudflare.
