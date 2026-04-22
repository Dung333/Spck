document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. DATA XE (MẶC ĐỊNH)
  // ==========================================
  const carData = {
    "VinFast VF 8": { price: "1.090.000.000 đ", specs: ["Động cơ điện", "402 HP", "Pin 82 kWh", "0-100km/h: 5.5s"], video: "https://www.youtube.com/embed/huHXx2-YOCs" },
    "Mercedes-Benz C-Class": { price: "1.709.000.000 đ", specs: ["1.5L Turbo", "204 HP", "Nội thất cao cấp", "MBUX"], video: "https://www.youtube.com/embed/7EJjsM7yv08" },
    "Audi Q3": { price: "1.890.000.000 đ", specs: ["1.4L", "150 HP", "Nội thất cao cấp", "0-100 km/h: 9.2s"], video: "https://www.youtube.com/embed/ioFDKjuXUgA" },
    "Nissan Qashqai": { price: "859.000.000 đ", specs: ["1.3L", "148-158 HP", "Nội thất công nghệ cao", "Hộp số CVT Xtronic"], video: "https://www.youtube.com/embed/GDQ4MMwSw9w" },
    "Toyota Corolla Altis": { price: "725.000.000 đ", specs: ["1.8L", "138 HP", "Nội thất công nghệ cao", "Hộp số CVT"], video: "https://www.youtube.com/embed/WJGFJnD1rXo" },
    "VinFast VF 3": { price: "300.000.000 đ", specs: ["1 motor điện", "43 HP", "Sạc từ 10% lên 70% trong 36 phút"], video: "https://www.youtube.com/embed/DOt8Je2Bvtw" },
    "VinFast VF 5": { price: "529.000.000 đ", specs: ["1 motor điện", "134 HP", "Trợ lý ảo, quản lý xe qua ứng dụng"], video: "https://www.youtube.com/embed/3v3mG2C0glk" },
    "Mazda 2": { price: "544.000.000 đ", specs: ["Skyactiv-G 1.5L", "110 HP", "4,7 - 5,4 L/100km"], video: "https://www.youtube.com/embed/Vzwr4G-ukBM" },
    "Mazda 3": { price: "600.000.000 đ", specs: ["Skyactiv-G 1.5L", "110 HP", "Kiểm soát gia tốc nâng cao GVC Plus"], video: "https://www.youtube.com/embed/SdMm7fV6DtY" },
    "Nissan Navara": { price: "960.000.000 đ", specs: ["Turbo Diesel 2.3L", "190 HP", "Tự động 7 cấp"], video: "https://www.youtube.com/embed/yMpQhIcpKvY" },
    "Ford Everest": { price: "1.099.000.000 đ", specs: ["Single Turbo 2.0L", "170 HP", "Tự động 6 cấp"], video: "https://www.youtube.com/embed/tI8OU_gc3HI" },
    "Ford Territory": { price: "800.000.000 đ", specs: ["1.5L EcoBoost", "160 HP", "Tự động 7 cấp"], video: "https://www.youtube.com/embed/WMXjsOqgYpw" },
    "Toyota Vios": { price: "540.000.000 đ", specs: ["1.5L Dual VVT-i", "106 HP", "Số sàn 5 cấp"], video: "https://www.youtube.com/embed/81wlwJCJjUA" },
    "Toyota Fortuner": { price: "1.055.000.000 đ", specs: ["2.4L", "147 HP", "Tự động 6 cấp"], video: "https://www.youtube.com/embed/dKdrfeGYF7g" },
    "Toyota Camry": { price: "1.220.000.000 đ", specs: ["2.0L", "170 HP", "Tự động vô cấp CVT"], video: "https://www.youtube.com/embed/nMCEB2nisvU" },
    "Toyota Yaris": { price: "600.000.000 đ", specs: ["1.5L", "107 HP", "Tự động vô cấp CVT"], video: "https://www.youtube.com/embed/fe5EW2SMvRs" },
    "Kia Morning": { price: "400.000.000 đ", specs: ["Kappa 1.25L", "85 HP", "Tự động 4 cấp"], video: "https://www.youtube.com/embed/cyhBb5cAQGY" },
    "Mitsubishi Xpander": { price: "560.000.000 đ", specs: ["1.5L MIVEC", "105 HP", "Tự động 4 cấp"], video: "https://www.youtube.com/embed/EuWXMf6UyLU" },
    "Hyundai Grand i10": { price: "360.000.000 đ", specs: ["Kappa 1.2L MPi", "83 HP", "Tự động 4 cấp"], video: "https://www.youtube.com/embed/cmhLhrNHDt4" },
    "Suzuki Swift": { price: "570.000.000 đ", specs: ["1.2L Mild-Hybrid", "82 HP", "Tự động vô cấp CVT"], video: "https://www.youtube.com/embed/Le5s47pYUt0" },
    "Mazda CX 5": { price: "840.000.000 đ", specs: ["Động cơ 2.0L", "154 HP", "Tự động 6 cấp"], video: "https://www.youtube.com/embed/pMyZgEHkEC8" },
    "Ford Ranger": { price: "1.000.000.000 đ", specs: ["2.0L Bi-Turbo", "210 HP", "Lội nước 800 mm"], video: "https://www.youtube.com/embed/WTodTR_9RCI" },
    "Range Rover Sport": { price: "6.000.000.000 đ", specs: ["I6 3.0L tăng áp", "400 HP", "Lội nước 900 mm"], video: "https://www.youtube.com/embed/4BajdQiKomk" },
    "Nissan GT-R R35": { price: "15.000.000.000 đ", specs: ["VR38DETT V6 3.8L", "565 HP", "0-100 km/h: 2.7s"], video: "https://www.youtube.com/embed/ppOhsNlndug" },
    "Mercedes AMG GT": { price: "7.550.000.000 đ", specs: ["V8 4.0L Biturbo", "585 HP", "0-100 km/h: 3.2s"], video: "https://www.youtube.com/embed/5MwTlCAmuPg" }
  };

  // ==========================================
  // 2. KHỞI TẠO SWIPER BANNER SHOWROOM
  // ==========================================
  const showroomElement = document.querySelector(".car-showroom");
  if (showroomElement && typeof Swiper !== 'undefined') {
    new Swiper(".car-showroom", {
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      effect: "fade",
      speed: 1000,
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    });
  }

  // ==========================================
  // 3. RENDER XE TỪ ADMIN (LOCALSTORAGE)
  // ==========================================
  const productContainer = document.querySelector(".product-grid"); // Đã sửa tên class cho đúng HTML

  function loadCarsFromAdmin() {
    if (!productContainer) return;
    const adminCars = JSON.parse(localStorage.getItem("cars")) || [];
    
    adminCars.forEach(car => {
      const carCard = `
        <div class="product-card" data-brand="${car.brand}" data-price="${car.price}" data-name="${car.name}">
          <img src="${car.image || './assets/default-car.jpg'}" alt="${car.name}" class="product-img">
          <div class="product-info">
            <h3 class="product-name">${car.name}</h3>
            <p class="product-price">${Number(car.price).toLocaleString()} đ</p>
            <div class="action-row">
              <a href="/test-drive.html" class="buy-btn">
                <i class="fa-solid fa-car"></i> Đăng ký lái thử
              </a>
              <button class="info-btn" title="Xem thông tin">𝑖</button>
            </div>
          </div>
        </div>
      `;
      productContainer.insertAdjacentHTML('beforeend', carCard);
    });
  }
  loadCarsFromAdmin(); // Gọi ngay khi load

  // ==========================================
  // 4. LỌC & TÌM KIẾM XE
  // ==========================================
  const searchInput = document.getElementById("searchInput");
  const brandFilter = document.getElementById("brandFilter");
  const priceFilter = document.getElementById("priceFilter");

  function filterCars() {
    // Phải query lại toàn bộ card (bao gồm cả card cũ và card admin vừa render)
    const cards = document.querySelectorAll(".product-card");
    const search = searchInput ? searchInput.value.toLowerCase() : "";
    const brand = brandFilter ? brandFilter.value : "all";
    const price = priceFilter ? priceFilter.value : "all";

    cards.forEach(card => {
      const nameEl = card.querySelector(".product-name");
      const name = nameEl ? nameEl.textContent.toLowerCase() : card.dataset.name.toLowerCase();
      const carBrand = card.dataset.brand;
      const carPrice = parseInt(card.dataset.price);

      let show = true;

      if (search && !name.includes(search)) show = false;
      if (brand !== "all" && carBrand !== brand) show = false;
      
      if (price === "low" && carPrice >= 1e9) show = false;
      if (price === "mid" && (carPrice < 1e9 || carPrice > 2e9)) show = false;
      if (price === "high" && carPrice <= 2e9) show = false;

      card.style.display = show ? "block" : "none";
    });
  }

  if (searchInput) searchInput.addEventListener("input", filterCars);
  if (brandFilter) brandFilter.addEventListener("change", filterCars);
  if (priceFilter) priceFilter.addEventListener("change", filterCars);

  // ==========================================
  // 5. HIỂN THỊ MODAL THÔNG TIN XE
  // ==========================================
  const modal = document.getElementById("carModal");
  const modalName = document.getElementById("modalName");
  const modalPrice = document.getElementById("modalPrice");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalVideo = document.getElementById("modalVideo");

  function showCarModal(name, car) {
    if (!modal) return;
    
    modalName.textContent = name;
    modalPrice.textContent = Number(car.price).toLocaleString() + " đ";
    
    modalSpecs.innerHTML = "";
    (car.specs || []).forEach(s => {
      const li = document.createElement("li");
      li.textContent = s;
      modalSpecs.appendChild(li);
    });

    if (car.video) {
      modalVideo.src = car.video;
      modalVideo.style.display = "block";
    } else {
      modalVideo.style.display = "none";
    }
    
    modal.style.display = "flex";
  }

  // Click "Xem ngay" trên Swiper Banner
  document.querySelectorAll(".detail-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const slide = e.target.closest(".car-slide");
      const name = slide.dataset.name;
      const car = carData[name];
      if (car) showCarModal(name, car);
    });
  });

  // Click "i" (info-btn) trong danh sách xe lưới
  if (productContainer) {
    productContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".info-btn");
      if (!btn) return;

      const card = btn.closest(".product-card");
      const name = card.dataset.name;

      // Ưu tiên tìm trong xe Admin trước, nếu không có mới tìm trong xe mặc định
      const localCars = JSON.parse(localStorage.getItem("cars")) || [];
      const car = localCars.find(c => c.name === name) || carData[name];

      if (car) showCarModal(name, car);
    });
  }

  // Đóng modal
  const closeBtn = document.querySelector(".close-btn");
  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.style.display = "none";
      if (modalVideo) modalVideo.src = ""; // Dừng video
    };
  }

  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
        if (modalVideo) modalVideo.src = ""; // Dừng video
      }
    };
  }

  // ==========================================
  // 6. XỬ LÝ ĐĂNG NHẬP (CRUD ADMIN)
  // ==========================================
  const ADMIN_EMAIL = "trantrizung@gmail.com";
  const loginBtn = document.getElementById("loginBtn");
  const emailInput = document.getElementById("emailInput");
  const adminBtn = document.querySelector(".admin-btn");

  // Hàm kiểm tra trạng thái Admin để cập nhật giao diện
  function checkAdmin() {
    const isAdmin = localStorage.getItem("isAdmin") === "true";

    // Hiển thị/Ẩn nút Quản lý xe
    if (adminBtn) {
      adminBtn.style.display = isAdmin ? "inline-block" : "none";
    }

    // Cập nhật ô nhập email và nút đăng nhập
    if (emailInput) {
      if (isAdmin) {
        emailInput.value = ADMIN_EMAIL;
        emailInput.disabled = true;
        if (loginBtn) loginBtn.innerText = "Đã đăng nhập";
      } else {
        emailInput.value = "";
        emailInput.disabled = false;
        if (loginBtn) loginBtn.innerText = "Đăng nhập";
      }
    }
  }

  // Xử lý sự kiện Đăng nhập
  if (loginBtn) {
    loginBtn.onclick = () => {
      const email = emailInput.value.trim();
      if (email === ADMIN_EMAIL) {
        localStorage.setItem("isAdmin", "true");
        alert("Đăng nhập thành công!");
        location.reload(); // Reload để đồng bộ lại toàn bộ trang
      } else {
        alert("Email không có quyền quản trị!");
      }
    };
  }

  // Đưa hàm logout ra ngoài phạm vi toàn cục (window) để HTML gọi được
  window.logout = function () {
    localStorage.removeItem("isAdmin");
    alert("Đã đăng xuất!");
    // Nếu đang ở trang admin thì quay về trang chủ, nếu ở trang chủ thì reload
    if (window.location.pathname.includes("admin.html")) {
      window.location.href = "index.html";
    } else {
      window.location.reload();
    }
  };

  // Chạy kiểm tra ngay khi trang load
  checkAdmin();
});