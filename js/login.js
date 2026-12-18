var loginForm = document.getElementById("loginForm");

function getUsers() {
    return JSON.parse(localStorage.getItem("viefood_users")) || [];
}

function showError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearErrors() {
    showError("loginEmailError", "");
    showError("loginPasswordError", "");
}

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        clearErrors();

        var email = document.getElementById("loginEmail").value.trim().toLowerCase();
        var password = document.getElementById("loginPassword").value.trim();

        var isValid = true;

        if (email === "") {
            showError("loginEmailError", "Vui lòng nhập email.");
            isValid = false;
        }

        if (password === "") {
            showError("loginPasswordError", "Vui lòng nhập mật khẩu.");
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        var users = getUsers();
        var foundUser = null;

        for (var i = 0; i < users.length; i++) {
            if (users[i].email === email && users[i].password === password) {
                foundUser = users[i];
                break;
            }
        }

        if (!foundUser) {
            showViefoodAlert(
                "Đăng nhập thất bại",
                "Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại."
            );
            return;
        }

        localStorage.setItem("viefood_current_user", email);

        showViefoodAlert(
            "Đăng nhập thành công!",
            "Chào mừng bạn quay lại với VieFood.",
            function() {
                window.location.href = "index.html";
            }
        );
    });
}