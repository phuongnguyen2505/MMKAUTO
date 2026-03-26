# MMK AUTO — Landing Page

Dự án clone giao diện trang web [mmkauto.vn](https://mmkauto.vn), xây dựng bằng **Vite + Vanilla JS**, tổ chức theo dạng component.

## 🚀 Cài đặt & Chạy

**Yêu cầu:** Node.js >= 16

```bash
# 1. Clone repo
git clone https://github.com/phuongnguyen2505/MMKAUTO.git
cd MMKAUTO

# 2. Cài dependencies
npm install

# 3. Chạy dev server
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`

## 📦 Build production

```bash
npm run build
```

Output xuất ra thư mục `dist/`

## 🗂 Cấu trúc thư mục

```
src/
├── components/     # Các component JS (Header, Hero, About,...)
├── styles/         # CSS theo từng component
└── js/             # Logic: counter, slider, accordion
public/
└── images/         # Ảnh tĩnh
```

## 🛠 Tech Stack

- [Vite](https://vitejs.dev/) — Build tool
- Vanilla JS — Không dùng framework
- CSS3 — Tự viết, không dùng thư viện UI
