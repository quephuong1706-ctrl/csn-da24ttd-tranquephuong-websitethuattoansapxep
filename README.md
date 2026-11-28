# P-SORTVIS — Website Trực Quan Hóa Thuật Toán Sắp Xếp

Website trực quan hóa hoạt động từng bước của các thuật toán sắp xếp, tích hợp đối chiếu mã nguồn **C++ / Python**, lưu đồ thuật toán, phân tích độ phức tạp và đánh giá hiệu năng trên tập dữ liệu lớn (**100 – 1.000.000 phần tử**).

- **Sinh viên thực hiện:** Trần Quế Phương
- **Lớp:** DA24TTD — Ngành Công nghệ thông tin — Trường Đại học Trà Vinh
- **Repository:** `csn-da24ttd-tranquephuong-websitethuattoansapxep`

---

## 1. Mục tiêu đề tài
- Minh họa trực quan quá trình sắp xếp từng bước giúp người học nắm rõ cơ chế so sánh, đổi chỗ/dịch chuyển, chia để trị hoặc phân phối theo chữ số.
- Liên kết trực quan hóa với mã nguồn minh họa (C++ và Python), lưu đồ thuật toán và bảng độ phức tạp thời gian / không gian (*Best, Average, Worst, Space, Stability*).
- Đánh giá thực nghiệm hành vi các thuật toán khi kích thước dữ liệu tăng từ quy mô nhỏ đến quy mô lớn.

---

## 2. Tính năng chính
1. **Trực quan hóa 7 thuật toán sắp xếp:**
   - **Bubble Sort**
   - **Selection Sort**
   - **Insertion Sort**
   - **Quick Sort** (phân hoạch Lomuto)
   - **Merge Sort** (chia đôi và trộn mảng)
   - **Heap Sort** (Max-Heap & `siftDown`)
   - **Radix Sort** (LSD theo từng chữ số)
2. **Điều khiển & bộ dữ liệu đa dạng:**
   - Các nút điều khiển: **Chạy**, **Tạm dừng**, **Tiến**, **Cuối**, **Áp dụng**, thanh điều chỉnh tốc độ và chế độ **So sánh với thuật toán khác**.
   - Các kiểu dữ liệu: *Ngẫu nhiên*, *Giảm dần*, *Đã có sẵn*, *Có trùng*, *Trộn đều*, *Số âm*, *1 phần tử*, *Toàn bằng*.
3. **Theo dõi song song khi mô phỏng:**
   - Bộ đếm phép toán (*So sánh*, *Đổi chỗ / Lần chèn*, *Ghi dữ liệu*) cùng chú thích quy ước rõ ràng.
   - Giải thích từng bước, highlight dòng code **C++ / Python**, lưu đồ thuật toán và bảng phân tích độ phức tạp.
4. **Đánh giá quy mô lớn (100 – 1.000.000 phần tử):**
   - Đo số phép toán trên các mốc từ `100` đến `1.000.000` phần tử với các dạng dữ liệu *Ngẫu nhiên*, *Đã xếp*, *Giảm dần*, *Có nhiều phần tử trùng*.
   - Tự động bỏ qua nhóm $O(n^2)$ khi $N > 100.000$ để tránh treo trình duyệt, hỗ trợ bấm dừng khi đang đo.

---

## 3. Cấu trúc thư mục
```text
P-SORTVIS/
├── index.html          # Giao diện và cấu trúc các khu vực trực quan / đánh giá
├── style.css           # Định dạng giao diện, màu sắc trạng thái và bố cục
├── script.js           # Logic mô phỏng từng bước, mã C++/Python, lưu đồ và benchmark
├── logo.jpg            # Logo hiển thị trên giao diện
├── README.md           # Tài liệu giới thiệu và hướng dẫn sử dụng dự án
└── progress-report/    # Thư mục lưu báo cáo tiến độ hàng tuần