// admin.js
document.addEventListener("DOMContentLoaded", () => {
  // 1. KIỂM TRA QUYỀN
  if (localStorage.getItem("isAdmin") !== "true") {
    alert("Không có quyền!");
    window.location.href = "index.html";
    return;
  }

  // 2. KHỞI TẠO BIẾN
  // Lấy dữ liệu từ localStorage ngay khi load trang
  let cars = JSON.parse(localStorage.getItem("cars")) || [];
  const list = document.getElementById("carList"); // Cần lấy đúng ID từ HTML

  // 3. HÀM HIỂN THỊ (RENDER)
  function render() {
    if (!list) return;
    list.innerHTML = "";

    cars.forEach((car, i) => {
      list.innerHTML += `
        <tr>
          <td>
            <img src="${car.image || './assets/default-car.jpg'}" width="50" style="border-radius:4px; margin-right:8px">
            ${car.name}
          </td>
          <td>${Number(car.price).toLocaleString()} đ</td>
          <td>${car.brand}</td>
          <td>${(car.specs || []).join("<br>")}</td>
          <td>${car.video ? "✅" : "❌"}</td>
          <td>
            <button onclick="editCar(${i})">✏️</button>
            <button onclick="deleteCar(${i})">🗑️</button>
          </td>
        </tr>
      `;
    });

    // QUAN TRỌNG: Lưu lại vào localStorage mỗi khi dữ liệu thay đổi
    localStorage.setItem("cars", JSON.stringify(cars));
  }

  // 4. HÀM THÊM XE
  window.addCar = function() {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();
    const brand = document.getElementById("brand").value.trim();
    const image = document.getElementById("image").value.trim();
    const specs = document.getElementById("specs").value.trim();
    const video = document.getElementById("video").value.trim();

    if (!name || !price || !brand) {
      alert("Vui lòng nhập đầy đủ thông tin cơ bản!");
      return;
    }

    const newCar = {
      name,
      price: parseInt(price.replace(/\D/g, "")),
      brand,
      image: image || "./assets/default-car.jpg",
      specs: specs ? specs.split(",") : [],
      video
    };

    cars.push(newCar);
    render(); // Hàm render sẽ tự động lưu vào localStorage

    // Reset form
    ["name", "price", "brand", "image", "specs", "video"].forEach(id => {
      document.getElementById(id).value = "";
    });
  };

  // 5. HÀM SỬA XE
  window.editCar = function(i) {
    const car = cars[i];
    
    const name = prompt("Tên mới:", car.name);
    if (name === null) return; 

    const price = prompt("Giá mới:", car.price);
    const brand = prompt("Hãng mới:", car.brand);
    const image = prompt("Link ảnh mới:", car.image);
    const specs = prompt("Thông số (cách nhau bởi dấu ,):", car.specs.join(","));
    const video = prompt("Video URL:", car.video);

    // Cập nhật mảng
    cars[i] = {
      name: name || car.name,
      price: price ? parseInt(String(price).replace(/\D/g, "")) : car.price,
      brand: brand || car.brand,
      image: image || car.image,
      specs: specs ? specs.split(",") : [],
      video: video || car.video
    };

    render();
  };

  // 6. HÀM XÓA XE
  window.deleteCar = function(i) {
    if(confirm("Bạn có chắc muốn xóa xe này?")) {
      cars.splice(i, 1);
      render();
    }
  };

  // Chạy lần đầu khi load trang
  render();
});