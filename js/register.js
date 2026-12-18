var registerForm = document.getElementById("registerForm");

function getUsers() {
    return JSON.parse(localStorage.getItem("viefood_users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("viefood_users", JSON.stringify(users));
}

function showError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearErrors() {
    showError("registerNameError", "");
    showError("registerEmailError", "");
    showError("registerPasswordError", "");
}

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        clearErrors();

        var fullname = document.getElementById("registerName").value.trim();
        var email = document.getElementById("registerEmail").value.trim().toLowerCase();
        var password = document.getElementById("registerPassword").value.trim();

        var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var isValid = true;

        if (fullname === "") {
            showError("registerNameError", "Vui lòng nhập họ tên.");
            isValid = false;
        } else if (!namePattern.test(fullname)) {
            showError("registerNameError", "Họ tên chỉ được nhập chữ cái.");
            isValid = false;
        }

        if (email === "") {
            showError("registerEmailError", "Vui lòng nhập email.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            showError("registerEmailError", "Email không hợp lệ.");
            isValid = false;
        }

        if (password === "") {
            showError("registerPasswordError", "Vui lòng nhập mật khẩu.");
            isValid = false;
        } else if (password.length < 6) {
            showError("registerPasswordError", "Mật khẩu phải từ 6 ký tự.");
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        var users = getUsers();

        for (var i = 0; i < users.length; i++) {
            if (users[i].email === email) {
                showError("registerEmailError", "Email này đã được đăng ký.");
                return;
            }
        }

        var newUser = {
            fullname: fullname,
            email: email,
            password: password,
            points: 0
        };

        users.push(newUser);
        saveUsers(users);

        localStorage.setItem("viefood_current_user", email);

        showViefoodAlert(
            "Đăng ký thành công!",
            "Tài khoản của bạn đã được tạo. Chào mừng bạn đến với VieFood.",
            function() {
                window.location.href = "index.html";
            }
        );
    });
}