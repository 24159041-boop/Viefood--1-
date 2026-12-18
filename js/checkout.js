var checkoutTableBody = document.getElementById("checkoutTableBody");
var billSplitBody = document.getElementById("billSplitBody");

var billTitle = document.getElementById("billTitle");
var billNote = document.getElementById("billNote");

var subTotal = document.getElementById("subTotal");
var shippingFee = document.getElementById("shippingFee");
var finalTotal = document.getElementById("finalTotal");
var pointDiscount = document.getElementById("pointDiscount");

var pointInfo = document.getElementById("pointInfo");
var usePoints = document.getElementById("usePoints");
var applyPointsBtn = document.getElementById("applyPointsBtn");
var pointRedeemError = document.getElementById("pointRedeemError");

var checkoutForm = document.getElementById("checkoutForm");
var customerName = document.getElementById("customerName");
var customerPhone = document.getElementById("customerPhone");
var customerAddress = document.getElementById("customerAddress");

var cardInfo = document.getElementById("cardInfo");
var cardNumber = document.getElementById("cardNumber");
var cardMonth = document.getElementById("cardMonth");
var cardYear = document.getElementById("cardYear");

var orders = JSON.parse(localStorage.getItem("viefood_group_order")) || [];
var ship = 15000;

var currentTotalBeforeDiscount = 0;
var redeemedPoints = 0;
var redeemedMoney = 0;

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

function getUsers() {
    return JSON.parse(localStorage.getItem("viefood_users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("viefood_users", JSON.stringify(users));
}

function getCurrentUser() {
    var users = getUsers();
    var currentEmail = localStorage.getItem("viefood_current_user");

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === currentEmail) {
            return users[i];
        }
    }

    return null;
}

function getBillMode() {
    var modes = document.getElementsByName("billMode");

    for (var i = 0; i < modes.length; i++) {
        if (modes[i].checked) {
            return modes[i].value;
        }
    }

    return "common";
}

function getPaymentMethod() {
    var payments = document.getElementsByName("payment");

    for (var i = 0; i < payments.length; i++) {
        if (payments[i].checked) {
            return payments[i].value;
        }
    }

    return "cash";
}

function renderCheckout() {
    checkoutTableBody.innerHTML = "";
    billSplitBody.innerHTML = "";

    var total = 0;
    var memberBills = {};
    var memberCount = 0;

    if (orders.length === 0) {
        checkoutTableBody.innerHTML = `
            <tr>
                <td colspan="4">Chưa có món nào trong đơn nhóm.</td>
            </tr>
        `;

        billSplitBody.innerHTML = `
            <tr>
                <td colspan="4">Chưa có dữ liệu chia bill.</td>
            </tr>
        `;

        ship = 0;
    } else {
        ship = 15000;
    }

    for (var i = 0; i < orders.length; i++) {
        var item = orders[i];

        total += item.total;

        checkoutTableBody.innerHTML += `
            <tr>
                <td>${item.member}</td>
                <td>${item.foodName}</td>
                <td>${item.quantity}</td>
                <td>${formatMoney(item.total)}</td>
            </tr>
        `;

        if (!memberBills[item.member]) {
            memberBills[item.member] = {
                quantity: 0,
                total: 0
            };
        }

        memberBills[item.member].quantity += item.quantity;
        memberBills[item.member].total += item.total;
    }

    for (var member in memberBills) {
        memberCount++;
    }

    var billMode = getBillMode();

    if (orders.length > 0 && billMode === "common") {
        billTitle.innerText = "Thanh toán chung";
        billNote.innerText = "Một người thanh toán toàn bộ đơn hàng gồm tiền món và phí giao hàng.";

        billSplitBody.innerHTML = `
            <tr>
                <td>Người nhận hàng</td>
                <td>${formatMoney(total)}</td>
                <td>${formatMoney(ship)}</td>
                <td>${formatMoney(total + ship)}</td>
            </tr>
        `;
    }

    if (orders.length > 0 && billMode === "separate") {
        billTitle.innerText = "Thanh toán riêng từng người";
        billNote.innerText = "Mỗi người trả tiền món của mình. Phí giao hàng được chia đều cho các thành viên.";

        var shipPerMember = Math.round(ship / memberCount);

        for (var name in memberBills) {
            var foodMoney = memberBills[name].total;
            var needPay = foodMoney + shipPerMember;

            billSplitBody.innerHTML += `
                <tr>
                    <td>${name}</td>
                    <td>${formatMoney(foodMoney)}</td>
                    <td>${formatMoney(shipPerMember)}</td>
                    <td>${formatMoney(needPay)}</td>
                </tr>
            `;
        }
    }

    currentTotalBeforeDiscount = total + ship;

    subTotal.innerText = formatMoney(total);
    shippingFee.innerText = formatMoney(ship);

    renderPointBox();
    updateFinalTotal();
}

function renderPointBox() {
    var user = getCurrentUser();

    if (!pointInfo || !usePoints || !applyPointsBtn) {
        return;
    }

    if (!user) {
        pointInfo.innerHTML = `
            Bạn chưa đăng nhập. 
            <a href="login.html">Đăng nhập</a> để sử dụng điểm.
        `;

        usePoints.disabled = true;
        applyPointsBtn.disabled = true;
        return;
    }

    pointInfo.innerHTML = `
        Bạn hiện có <b>${user.points || 0} điểm</b>.
        Có thể dùng điểm để trừ vào tiền thanh toán.
    `;

    usePoints.disabled = false;
    applyPointsBtn.disabled = false;
}

function updateFinalTotal() {
    var finalMoney = currentTotalBeforeDiscount - redeemedMoney;

    if (finalMoney < 0) {
        finalMoney = 0;
    }

    if (pointDiscount) {
        pointDiscount.innerText = "-" + formatMoney(redeemedMoney);
    }

    finalTotal.innerText = formatMoney(finalMoney);
}

function applyRewardPoints() {
    if (!pointRedeemError) {
        return;
    }

    pointRedeemError.innerText = "";

    var user = getCurrentUser();

    if (!user) {
        pointRedeemError.innerText = "Bạn cần đăng nhập để đổi điểm.";
        return;
    }

    var pointsInput = Number(usePoints.value);

    if (pointsInput <= 0 || usePoints.value === "") {
        pointRedeemError.innerText = "Vui lòng nhập số điểm muốn đổi.";
        return;
    }

    if (pointsInput > (user.points || 0)) {
        pointRedeemError.innerText = "Số điểm nhập vượt quá điểm hiện có.";
        return;
    }

    var maxPointCanUse = Math.floor(currentTotalBeforeDiscount / 10);

    if (pointsInput > maxPointCanUse) {
        pointRedeemError.innerText = "Số điểm vượt quá giá trị đơn hàng.";
        return;
    }

    redeemedPoints = pointsInput;
    redeemedMoney = redeemedPoints * 10;

    updateFinalTotal();
    showViefoodAlert(
    "Áp dụng điểm thành công!",
    "Bạn đã sử dụng " +
    redeemedPoints +
    " điểm và được giảm " +
    formatMoney(redeemedMoney) +
    "."
);
}

function showError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearErrors() {
    showError("customerNameError", "");
    showError("customerPhoneError", "");
    showError("customerAddressError", "");
    showError("cardNumberError", "");
    showError("cardMonthError", "");
    showError("cardYearError", "");

    if (pointRedeemError) {
        pointRedeemError.innerText = "";
    }
}

function validateCheckout() {
    clearErrors();

    var isValid = true;
    var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;
    var phonePattern = /^[0-9]{10}$/;
    var cardPattern = /^[0-9]{16}$/;

    if (customerName.value.trim() === "") {
        showError("customerNameError", "Vui lòng nhập họ tên.");
        isValid = false;
    } else if (!namePattern.test(customerName.value.trim())) {
        showError("customerNameError", "Họ tên chỉ được nhập chữ cái.");
        isValid = false;
    }

    if (customerPhone.value.trim() === "") {
        showError("customerPhoneError", "Vui lòng nhập số điện thoại.");
        isValid = false;
    } else if (!phonePattern.test(customerPhone.value.trim())) {
        showError("customerPhoneError", "Số điện thoại phải gồm 10 chữ số.");
        isValid = false;
    }

    if (customerAddress.value.trim() === "") {
        showError("customerAddressError", "Vui lòng nhập địa chỉ.");
        isValid = false;
    }
    if (orders.length === 0) {
    showViefoodAlert(
        "Đơn hàng trống!",
        "Bạn chưa có món nào trong đơn nhóm."
    );

    isValid = false;
}

    if (getPaymentMethod() === "card") {
        if (!cardPattern.test(cardNumber.value.trim())) {
            showError("cardNumberError", "Số thẻ phải gồm đúng 16 chữ số.");
            isValid = false;
        }

        if (cardMonth.value === "") {
            showError("cardMonthError", "Vui lòng chọn tháng.");
            isValid = false;
        }

        if (cardYear.value === "") {
            showError("cardYearError", "Vui lòng chọn năm.");
            isValid = false;
        }
    }

    return isValid;
}

function updateUserPointsAfterPayment(finalMoneyAfterDiscount) {
    var currentEmail = localStorage.getItem("viefood_current_user");

    if (!currentEmail) {
        return 0;
    }

    var users = getUsers();
    var earnedPoints = Math.floor(finalMoneyAfterDiscount / 10000);

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === currentEmail) {
            users[i].points = (users[i].points || 0) - redeemedPoints;

            if (users[i].points < 0) {
                users[i].points = 0;
            }

            users[i].points += earnedPoints;
            break;
        }
    }

    saveUsers(users);

    return earnedPoints;
}

document.addEventListener("change", function(event) {
    if (event.target.name === "payment") {
        if (getPaymentMethod() === "card") {
            cardInfo.style.display = "block";
        } else {
            cardInfo.style.display = "none";
        }
    }

    if (event.target.name === "billMode") {
        renderCheckout();
    }
});

if (applyPointsBtn) {
    applyPointsBtn.addEventListener("click", function() {
        applyRewardPoints();
    });
}

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (validateCheckout()) {

        var billModeText = "thanh toán chung";

        if (getBillMode() === "separate") {
            billModeText = "thanh toán riêng từng người";
        }

        var finalMoneyAfterDiscount =
            currentTotalBeforeDiscount - redeemedMoney;

        if (finalMoneyAfterDiscount < 0) {
            finalMoneyAfterDiscount = 0;
        }

        // Cập nhật điểm thành viên
        var earnedPoints =
            updateUserPointsAfterPayment(finalMoneyAfterDiscount);

        // Xóa đơn nhóm sau khi thanh toán
        localStorage.removeItem("viefood_group_order");

        // Nội dung thông báo
        var successMessage = "";

        if (localStorage.getItem("viefood_current_user")) {

            successMessage =
                "Thanh toán thành công theo hình thức " +
                billModeText +
                "! Bạn đã dùng " +
                redeemedPoints +
                " điểm và nhận thêm " +
                earnedPoints +
                " điểm thưởng.";

        } else {

            successMessage =
                "Thanh toán thành công theo hình thức " +
                billModeText +
                "! Đăng nhập để tích điểm cho lần sau.";

        }

        // Hiển thị thông báo VIEFOOD và chuyển trang sau khi xác nhận
        showViefoodAlert(
            "Thanh toán thành công!",
            successMessage,
            function() {
                window.location.href = "index.html";
            }
        );
    }
});

renderCheckout();
