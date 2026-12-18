var orderForm = document.getElementById("groupOrderForm");
var memberName = document.getElementById("memberName");
var foodSelect = document.getElementById("foodSelect");
var quantity = document.getElementById("quantity");

var orderTableBody = document.getElementById("orderTableBody");
var totalQuantity = document.getElementById("totalQuantity");
var totalPrice = document.getElementById("totalPrice");
var memberPayBody = document.getElementById("memberPayBody");
var clearOrderBtn = document.getElementById("clearOrderBtn");

var memberNameError = document.getElementById("memberNameError");
var foodSelectError = document.getElementById("foodSelectError");
var quantityError = document.getElementById("quantityError");

var inviteLink = document.getElementById("inviteLink");
var copyInviteBtn = document.getElementById("copyInviteBtn");
var inviteMemberForm = document.getElementById("inviteMemberForm");
var inviteMemberName = document.getElementById("inviteMemberName");
var memberList = document.getElementById("memberList");

var groupOrders = JSON.parse(localStorage.getItem("viefood_group_order")) || [];
var groupMembers = JSON.parse(localStorage.getItem("viefood_group_members")) || [];
var groupCode = localStorage.getItem("viefood_group_code");

if (!groupCode) {
    groupCode = "VF" + Date.now();
    localStorage.setItem("viefood_group_code", groupCode);
}

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

function saveOrder() {
    localStorage.setItem("viefood_group_order", JSON.stringify(groupOrders));
}

function saveMembers() {
    localStorage.setItem("viefood_group_members", JSON.stringify(groupMembers));
}

function resetError() {
    memberNameError.innerText = "";
    foodSelectError.innerText = "";
    quantityError.innerText = "";
}

function validateOrderForm() {
    resetError();

    var isValid = true;
    var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;

    if (memberName.value.trim() === "") {
        memberNameError.innerText = "Vui lòng nhập tên thành viên.";
        isValid = false;
    } else if (!namePattern.test(memberName.value.trim())) {
        memberNameError.innerText = "Tên chỉ được nhập chữ cái.";
        isValid = false;
    }

    if (foodSelect.value === "") {
        foodSelectError.innerText = "Vui lòng chọn món ăn.";
        isValid = false;
    }

    if (quantity.value === "" || Number(quantity.value) <= 0) {
        quantityError.innerText = "Số lượng phải là số nguyên dương.";
        isValid = false;
    }

    return isValid;
}

function renderOrder() {
    orderTableBody.innerHTML = "";
    memberPayBody.innerHTML = "";

    var sumQuantity = 0;
    var sumPrice = 0;
    var memberPayments = {};

    if (groupOrders.length === 0) {
        orderTableBody.innerHTML = `
            <tr>
                <td colspan="6">Chưa có món nào trong đơn nhóm.</td>
            </tr>
        `;

        memberPayBody.innerHTML = `
            <tr>
                <td colspan="3">Chưa có dữ liệu thanh toán.</td>
            </tr>
        `;
    }

    for (var i = 0; i < groupOrders.length; i++) {
        var item = groupOrders[i];

        sumQuantity += item.quantity;
        sumPrice += item.total;

        if (!memberPayments[item.member]) {
            memberPayments[item.member] = {
                quantity: 0,
                total: 0
            };
        }

        memberPayments[item.member].quantity += item.quantity;
        memberPayments[item.member].total += item.total;

        orderTableBody.innerHTML += `
            <tr>
                <td>${item.member}</td>
                <td>${item.foodName}</td>
                <td>${item.quantity}</td>
                <td>${formatMoney(item.price)}</td>
                <td>${formatMoney(item.total)}</td>
                <td>
                    <button onclick="deleteOrder(${i})">Xóa</button>
                </td>
            </tr>
        `;
    }

    for (var member in memberPayments) {
        memberPayBody.innerHTML += `
            <tr>
                <td>${member}</td>
                <td>${memberPayments[member].quantity}</td>
                <td>${formatMoney(memberPayments[member].total)}</td>
            </tr>
        `;
    }

    totalQuantity.innerText = sumQuantity;
    totalPrice.innerText = formatMoney(sumPrice);
}

function deleteOrder(index) {
    groupOrders.splice(index, 1);
    saveOrder();
    renderOrder();
}

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (validateOrderForm()) {
        var foodData = foodSelect.value.split("|");
        var foodName = foodData[0];
        var price = Number(foodData[1]);
        var qty = Number(quantity.value);
        var name = memberName.value.trim();

        var orderItem = {
            member: name,
            foodName: foodName,
            price: price,
            quantity: qty,
            total: price * qty
        };

        groupOrders.push(orderItem);

        if (!groupMembers.includes(name)) {
            groupMembers.push(name);
            saveMembers();
            renderMembers();
        }

        saveOrder();
        renderOrder();

        foodSelect.value = "";
        quantity.value = 1;
        // Hiệu ứng thông báo thêm món
if (typeof showAddToCartEffect === "function") {
    showAddToCartEffect(foodName);
}

// Hiệu ứng pháo hoa
launchViefoodFireworks();
    }
});

clearOrderBtn.addEventListener("click", function() {
    var confirmClear = confirm("Bạn có chắc muốn xóa toàn bộ đơn nhóm không?");

    if (confirmClear) {
        groupOrders = [];
        saveOrder();
        renderOrder();
    }
});

function createInviteLink() {
    if (inviteLink) {
        inviteLink.value = window.location.origin + "/order.html?group=" + groupCode;
    }
}

function renderMembers() {
    if (!memberList) {
        return;
    }

    memberList.innerHTML = "";

    if (groupMembers.length === 0) {
        memberList.innerHTML = "<li>Chưa có thành viên</li>";
        return;
    }

    for (var i = 0; i < groupMembers.length; i++) {
        memberList.innerHTML += `<li>${groupMembers[i]}</li>`;
    }
}
if (copyInviteBtn) {
    copyInviteBtn.addEventListener("click", function() {

        inviteLink.select();
        document.execCommand("copy");

        showViefoodAlert(
            "Sao chép thành công!",
            "Đường dẫn tham gia nhóm đã được sao chép."
        );

    });
}

if (inviteMemberForm) {
    inviteMemberForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = inviteMemberName.value.trim();
        var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;

        if (name === "") {
            alert("Vui lòng nhập tên thành viên.");
            return;
        }

        if (!namePattern.test(name)) {
            alert("Tên thành viên chỉ được nhập chữ cái.");
            return;
        }

        if (groupMembers.includes(name)) {
            alert("Thành viên này đã có trong nhóm.");
            return;
        }

        groupMembers.push(name);
        saveMembers();
        renderMembers();

        inviteMemberName.value = "";
        showAddToCartEffect("Đã thêm thành viên " + name + " vào nhóm!");
    });
}

createInviteLink();
renderMembers();
renderOrder();
/* =========================================
   HIỆU ỨNG PHÁO HOA VIEFOOD
========================================= */

function launchViefoodFireworks() {

    if (typeof confetti !== "function") {
        console.error("Chưa tải được thư viện Canvas Confetti.");
        return;
    }

    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 6,
            angle: 60,
            spread: 70,
            origin: { x: 0 },
            colors: ["#ff5e14", "#ffb347", "#ffd700", "#ffffff"]
        });

        confetti({
            particleCount: 6,
            angle: 120,
            spread: 70,
            origin: { x: 1 },
            colors: ["#ff5e14", "#ffb347", "#ffd700", "#ffffff"]
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();
}



