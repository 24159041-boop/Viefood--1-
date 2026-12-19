
/* ==================================================
   VIEFOOD - MAIN JAVASCRIPT
   DÙNG CHUNG TOÀN WEBSITE
================================================== */

/* ==================================================
   1. TẢI NAVBAR VÀ FOOTER
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    loadNavbar();
    loadFooter();

});


function loadNavbar() {

    var navbarContainer = document.getElementById("navbar-container");

    if (!navbarContainer) {
        return;
    }

    fetch("components/navbar.html")
        .then(function (response) {

            if (!response.ok) {
                throw new Error("Không tải được components/navbar.html");
            }

            return response.text();

        })
        .then(function (data) {

        navbarContainer.innerHTML = data;

updateAuthArea(); // Cập nhật tên người dùng
createThemeButton();

setActiveNavLink();

/* ==================================================
   HIỂN THỊ TÀI KHOẢN ĐÃ ĐĂNG NHẬP
================================================== */

function updateAuthArea() {

    var authArea = document.getElementById("authArea");

    if (!authArea) {
        return;
    }

    // Lấy email người dùng đang đăng nhập
    var currentEmail = localStorage.getItem("viefood_current_user");

    // Chưa đăng nhập: giữ hai nút mặc định
    if (!currentEmail) {
        authArea.innerHTML = `
            <a href="login.html" class="auth-link">Đăng nhập</a>
            <a href="register.html" class="auth-register">Đăng ký</a>
        `;
        return;
    }

    // Lấy danh sách tài khoản đã đăng ký
    var users = JSON.parse(localStorage.getItem("viefood_users")) || [];

    // Tìm tài khoản hiện tại bằng email
    var currentUser = users.find(function(user) {
        return user.email === currentEmail;
    });

    // Nếu không tìm thấy tài khoản
    if (!currentUser) {
        localStorage.removeItem("viefood_current_user");

        authArea.innerHTML = `
            <a href="login.html" class="auth-link">Đăng nhập</a>
            <a href="register.html" class="auth-register">Đăng ký</a>
        `;
        return;
    }

    // Hiển thị tên người dùng
    authArea.innerHTML = `
        <span class="user-welcome">
            Xin chào, ${currentUser.fullname}
        </span>

        <button type="button" class="auth-logout" id="logoutBtn">
            Đăng xuất
        </button>
    `;

    // Xử lý đăng xuất
    var logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function() {

        localStorage.removeItem("viefood_current_user");

        window.location.href = "index.html";

    });

}


        })
        .catch(function (error) {

            console.error("Lỗi tải Navbar:", error);

        });

}


function loadFooter() {

    var footerContainer = document.getElementById("footer-container");

    if (!footerContainer) {
        return;
    }

    fetch("components/footer.html")
        .then(function (response) {

            if (!response.ok) {
                throw new Error("Không tải được components/footer.html");
            }

            return response.text();

        })
        .then(function (data) {

            footerContainer.innerHTML = data;

        })
        .catch(function (error) {

            console.error("Lỗi tải Footer:", error);

        });

}
/* ==================================================
   2. ĐÁNH DẤU TRANG ĐANG TRUY CẬP
================================================== */

function setActiveNavLink() {

    var currentPage = window.location.pathname.split("/").pop();

    var navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {

        var linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });

}


/* ==================================================
   3. PHÁO HOA DÙNG CHUNG TOÀN WEBSITE
================================================== */

function launchViefoodFireworks() {

    if (typeof confetti !== "function") {
        console.warn("Chưa tải thư viện canvas-confetti!");
        return;
    }

    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 5,
            angle: 60,
            spread: 70,
            origin: { x: 0 },
            colors: ["#FF5E14", "#F8B12F", "#FFFFFF"]
        });

        confetti({
            particleCount: 5,
            angle: 120,
            spread: 70,
            origin: { x: 1 },
            colors: ["#FF5E14", "#F8B12F", "#FFFFFF"]
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();

}


/* ==================================================
   4. THÔNG BÁO VIEFOOD DÙNG CHUNG
================================================== */

function showViefoodAlert(title, message, callback) {

    var oldAlert = document.querySelector(".viefood-alert-overlay");

    if (oldAlert) {
        oldAlert.remove();
    }

    var overlay = document.createElement("div");

    overlay.className = "viefood-alert-overlay";

    overlay.innerHTML = `
        <div class="viefood-alert-box">

            <div class="viefood-alert-icon">
                ✓
            </div>

            <h2>${title}</h2>

            <p>${message}</p>

            <button class="viefood-alert-btn" id="viefoodAlertOk">
                OK
            </button>

        </div>
    `;

    document.body.appendChild(overlay);

    launchViefoodFireworks();

    var okBtn = overlay.querySelector("#viefoodAlertOk");

    okBtn.addEventListener("click", function () {

        overlay.remove();

        if (typeof callback === "function") {
            callback();
        }

    });

}


/* ==================================================
   5. DARK MODE TOGGLE
================================================== */

function createThemeButton() {

    var authArea = document.getElementById("authArea");

    if (!authArea) {
        return;
    }

    var oldThemeBtn = document.getElementById("themeToggle");

    if (oldThemeBtn) {

        oldThemeBtn.className = "theme-toggle-btn";
        oldThemeBtn.type = "button";

        authArea.appendChild(oldThemeBtn);

        setupDarkModeButton(oldThemeBtn);

        return;
    }

    var themeBtn = document.createElement("button");

    themeBtn.id = "themeToggle";
    themeBtn.className = "theme-toggle-btn";
    themeBtn.type = "button";
    themeBtn.innerHTML = "🌙";

    authArea.appendChild(themeBtn);

    setupDarkModeButton(themeBtn);

}


function setupDarkModeButton(themeBtn) {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");
        themeBtn.innerHTML = "☀️";

    } else {

        document.body.classList.remove("dark-mode");
        themeBtn.innerHTML = "🌙";

    }

    themeBtn.onclick = function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeBtn.innerHTML = "☀️";
            localStorage.setItem("theme", "dark");

        } else {

            themeBtn.innerHTML = "🌙";
            localStorage.setItem("theme", "light");

        }

    };

}
/* =========================================
   VIEFOOD - HIỆU ỨNG THÊM MÓN VÀO ĐƠN NHÓM
========================================= */

function showAddToCartEffect(foodName) {

    // Xóa thông báo cũ nếu có
    var oldToast = document.querySelector(".viefood-toast");

    if (oldToast) {
        oldToast.remove();
    }

    // Tạo thông báo
    var toast = document.createElement("div");

    toast.className = "viefood-toast";

    toast.innerHTML = `
        <span class="viefood-toast-icon">🎉</span>
        <span class="viefood-toast-message">
            Đã thêm ${foodName} vào đơn nhóm!
        </span>
    `;

    document.body.appendChild(toast);

    // Hiển thị thông báo
    requestAnimationFrame(function() {
        toast.classList.add("show");
    });

    // Tạo canvas pháo hoa
    var canvas = document.createElement("canvas");

    canvas.className = "viefood-fireworks";

    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    var particles = [];

    // Tạo pháo hoa
    function createFirework(x, y) {

        var colors = [
            "#ff5e14",
            "#ffcc00",
            "#ff4081",
            "#00c8ff",
            "#a855f7",
            "#ff8c42"
        ];

        for (var i = 0; i < 45; i++) {

            var angle = Math.PI * 2 * i / 45;
            var speed = Math.random() * 5 + 2;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color: colors[
                    Math.floor(Math.random() * colors.length)
                ],
                size: Math.random() * 4 + 2
            });
        }
    }

    // Bắn pháo hoa tại nhiều vị trí
    createFirework(
        canvas.width * 0.25,
        canvas.height * 0.35
    );

    createFirework(
        canvas.width * 0.75,
        canvas.height * 0.3
    );

    createFirework(
        canvas.width * 0.5,
        canvas.height * 0.2
    );

    // Chạy hiệu ứng
    var animation;

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(function(particle) {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.04;

            particle.life -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.life);

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();
        });

        ctx.globalAlpha = 1;

        particles = particles.filter(function(particle) {
            return particle.life > 0;
        });

        if (particles.length > 0) {
            animation = requestAnimationFrame(animateFireworks);
        } else {
            cancelAnimationFrame(animation);
            canvas.remove();
        }
    }

    animateFireworks();

    // Tự động ẩn thông báo sau 3 giây
    setTimeout(function() {

        toast.classList.remove("show");

        setTimeout(function() {
            toast.remove();
        }, 400);

    }, 3000);
}
function showAddToCartEffect(foodName) {
    // Toàn bộ nội dung hàm hiệu ứng pháo hoa
}