# Zincate

Thư viện ôn tập đa môn học chạy hoàn toàn bằng HTML, CSS và JavaScript tĩnh.

## Xuất bản bằng GitHub Pages

1. Tạo một repository **public** mới trên GitHub (để website có thể truy cập công khai).
2. Mở PowerShell tại thư mục dự án và đẩy mã nguồn lên repository:

   ```powershell
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repository>.git
   git push -u origin main
   ```

3. Trong repository, vào **Settings → Pages** và chọn **GitHub Actions** làm nguồn triển khai.
4. Chờ workflow **Deploy static site to GitHub Pages** chạy thành công trong tab **Actions**. Link website sẽ hiển thị trong **Settings → Pages**; với repository thông thường, link có dạng `https://<username>.github.io/<repository>/`.

Mỗi lần đẩy cập nhật lên nhánh `main`, GitHub Actions sẽ tự triển khai lại website.
