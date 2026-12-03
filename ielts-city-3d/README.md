# IELTS CITY · Miss Hien Created

Game học IELTS 3D phong cách Roblox: đi dạo thành phố, kết bạn với 100 cư dân, làm ca làm mini và luyện **Từ vựng (150 từ, Band 5.5 → 7.5+), Reading, Listening, Speaking, Writing**.

Game chạy ngay trên trình duyệt và **cài được như một ứng dụng (Web App / PWA)** trên điện thoại, máy tính bảng và máy tính.

## 📲 Cài IELTS CITY như ứng dụng
Mở https://hiennguyenngocle0307.github.io/ielts-city-3d/ rồi:
- **Android (Chrome) / máy tính (Chrome, Edge):** bấm nút **📲 Cài app**  ở màn hình bắt đầu hoặc trong Menu ☰ — hoặc biểu tượng cài đặt trên thanh địa chỉ.
- **iPhone / iPad (Safari):** bấm **Chia sẻ ⬆️ → Thêm vào MH chính (Add to Home Screen)** → Thêm.

Sau khi cài:
- Có biểu tượng **IC** trên màn hình chính, mở toàn màn hình như app thật.
- **Chơi được khi không có mạng** (sau lần mở đầu tiên). Tiến độ lưu trên máy.
- Nhấn giữ biểu tượng app để mở nhanh **Từ vựng / Reading / Listening**.
- Khi có bản mới sẽ hiện thông báo **“Có bản cập nhật”** — bấm để tải lại.

### Cấu trúc thư mục
| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ game (bản đồ 3D, nhân vật, va chạm, điều khiển) |
| `city-learn.js` | Chuỗi nhiệm vụ + Quest Tracker, luồng câu hỏi 4 bước, ngân hàng câu hỏi không lặp |
| `app.css` | Tailwind đã build sẵn (không cần CDN) |
| `vendor/` | Three.js r128, canvas-confetti (chạy offline) |
| `manifest.webmanifest`, `icons/`, `screenshots/` | Thông tin cài đặt app |
| `sw.js` | Service worker — lưu cache để chơi offline |

## Chơi thử / Deploy lên GitHub Pages
1. Đưa **cả thư mục** (`index.html`, `city-learn.js`, `app.css`, `sw.js`, `manifest.webmanifest`, `vendor/`, `icons/`, `screenshots/`) lên repository.
2. Vào **Settings → Pages → Deploy from a branch → `main` / `(root)`** → Save.
3. Sau 1–2 phút game chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/` — bản hiện tại: https://hiennguyenngocle0307.github.io/ielts-city-3d/.

## Có gì mới ở v17
### 🎮 Điều khiển
- **Cần điều khiển (joystick) + nút Nhảy ở góc phải** — vùng ngón cái; biểu cảm chuyển sang góc trái.
- **Chạm để đi (Tap/Click-to-Move):** chạm/click bất kỳ chỗ nào trên đường → nhân vật tự tìm đường (A*) và chạy tới, có vòng tròn xanh đánh dấu điểm đến. Chạm vào một toà nhà → chạy tới quản lý trước cửa. Kéo cần/phím WASD sẽ huỷ tự chạy.
### 🧱 Va chạm
- Cây, cột đèn, đèn giao thông, ghế, bồn hoa, hàng rào cây, nhà, ô dù, đài phun nước, vòng quay, lưới tennis và 9 công trình đều có hitbox — không còn đi xuyên; chạm vào sẽ **trượt dọc theo tường**. Hàng rào cây có lối đi 4 m để vào các Block; nhảy để vượt hàng rào thấp.
### 🎯 Nhiệm vụ có dẫn dắt
- Bảng **Nhiệm vụ** góc trên-trái: việc cần làm, ở đâu, cách làm, tiến độ, khoảng cách; nút **🧭 Dẫn đường** tự chạy tới mục tiêu, **💬 Bắt đầu** khi đã tới nơi. Chạm tiêu đề để thu gọn.
- Trong thế giới: **cột sáng vàng + viên đá xoay** trên mục tiêu và **mũi tên vàng dưới chân** chỉ hướng.
- Chuỗi 11 bước: Coach Minh (từ vựng) → kết bạn 3 cư dân → tìm 3 cuộn bản đồ 📜 ở Block 1 → câu đố Nhà sách → ca làm Quán Phở → Listening → Reading → Đàm phán → Writing → Speaking → Thử thách cuối ở Nhà Vòm Trắng. Bước đã làm trước đó tự được tính.
### ✅ Luồng trả lời 4 bước (mọi thử thách)
Chọn đáp án → **Kiểm tra** → phản hồi ngay **Đúng/Sai** (màu xanh/đỏ, âm thanh, đáp án đúng + giải thích) → **Tiếp tục**. Cuối lượt có bảng kết quả, nút **Thử lại (câu mới)** nếu chưa đạt.
### 🔀 Câu hỏi đa dạng, không lặp
- Dạng bài: trắc nghiệm Anh→Việt / Việt→Anh, điền từ vào câu, nghe & gõ chính tả, **nối từ với nghĩa**, **ghép câu**, **nghe tình huống & chọn** (19 tình huống theo từng địa điểm), nghe & chọn từ còn thiếu.
- Listening: 31 câu (mỗi lượt 5 câu mới). Mỗi cư dân đổi dạng thử thách xoay vòng. Câu đã hỏi được ghi nhớ trong phiên chơi (`sessionStorage`) — chỉ lặp lại khi đã dùng hết kho.
### 📱 Màn hình điện thoại dài (20:9, 21:9) & xoay ngang
- Dùng `100dvh`, `env(safe-area-inset-*)`, kích thước cần điều khiển theo `vmin`; hộp thoại không vượt quá chiều cao màn hình, nút Kiểm tra/Tiếp tục luôn dính ở đáy hộp thoại. Màn hình thấp (xoay ngang) đưa các nút camera thành hàng ngang.

## Có gì mới ở v16
### 👤 Nhân vật Roblox nâng cấp
- Thân, tay, chân bo tròn kiểu Rthro; tay xoay ở vai, chân xoay ở hông (giày đung đưa theo bước chân).
- 5 kiểu tóc 3D (dài, ngắn, đuôi ngựa, búi đôi, dựng), 8 màu tóc, 6 màu da — chọn trong Tủ đồ hoặc màn hình bắt đầu.
- Khuôn mặt có mi mắt, mắt sao lấp lánh; quần áo 512px có vân vải và đường may.
- Bảng tên nổi trên đầu (kiểu Roblox), dấu **?** / **!** / **✓** nhấp nhô trên NPC nhiệm vụ.
- Thở, nghiêng đầu khi đứng yên; NPC quay mặt về phía người chơi.
- Thú cưng theo loài: tai thỏ dài, mắt gấu trúc, mõm heo, mỏ & mào gà, đuôi cáo, sừng rồng, đuôi vẫy.

### 🎨 Đồ hoạ
- Ánh sáng phản chiếu bầu trời (image-based lighting) cho kim loại, kính, sơn xe, tóc.
- Bóng đổ sắc nét bám theo nhân vật; thêm mức **Ultra**. Máy cảm ứng mặc định mức Trung.
- Mỗi thành phố có ánh sáng riêng; Neo-Tokyo & Galaxy về đêm: cửa sổ và đèn đường phát sáng, đom đóm.
- Hàng nghìn bụi cỏ & hoa dại (instanced), cánh hoa anh đào rơi, mây trôi, nước đài phun gợn sóng.
- Xe có kính, đèn pha/đèn hậu, mâm bánh; mái nhà có pin mặt trời; Photo Mode có nút **💾 Lưu ảnh**.

### ✅ Kiểm tra nội dung bài test (đã sửa)
| Vấn đề cũ | Đã sửa |
|---|---|
| Đáp án đúng luôn là lựa chọn **A** (học sinh đoán được) | Xáo trộn thứ tự đáp án mỗi lần mở |
| Listening, Writing, Speaking bấm "Kiểm tra" là được thưởng, **không chấm** | Chấm từng câu, hiển thị đáp án & giải thích |
| Reading ghi "đủ 4 dạng" nhưng không có Short Answer, không có câu NOT GIVEN | Thêm 8 câu (NOT GIVEN, Short Answer, MCQ) |
| Bài 2 chấp nhận "fresh" là đúng (sai — đoạn văn là *aromatic broth*) | Bỏ đáp án sai; bỏ "dome" ở bài 1 |
| 4 từ vựng (facility, amenity, curb waste, broaden horizons) — chế độ "Điền câu" lộ luôn đáp án | Viết lại câu ví dụ + bộ tạo chỗ trống mới |
| IPA *rapport* sai | /ræˈpɔːr/ |
| Làm lại 1 bài để "cày" xu vô hạn | Mỗi bài chỉ thưởng 1 lần |
| Band trên HUD luôn 5.5 | **Band ước tính** tính từ kết quả thật |
| Thú cưng/phụ kiện đã mua & tiến độ công trình mất khi tải lại | Lưu vào trình duyệt |
| Gõ chữ hoa (Shift) trong ô trả lời bật/tắt Shift Lock | Đã sửa |

Speaking có nút 🎙️ nhận giọng nói (Chrome/Edge) và nhận xét tự động theo 4 tiêu chí — chỉ là **ước lượng**, không thay thế giám khảo.
