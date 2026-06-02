const qtyInputs = document.querySelectorAll(".qty");
const totalPrice = document.getElementById("totalPrice");
const formTotal = document.getElementById("formTotal");
const orderForm = document.getElementById("orderForm");

function updateTotal() {
    let total = 0;

    qtyInputs.forEach(input => {
        const row = input.closest("tr");
        const price = parseInt(row.querySelector(".price").textContent);
        const qty = parseInt(input.value) || 0;
        const subtotal = price * qty;

        row.querySelector(".subtotal").textContent = subtotal;
        total += subtotal;
    });

    totalPrice.textContent = total;

    if (formTotal) {
        formTotal.value = total;
    }
}

qtyInputs.forEach(input => {
    input.addEventListener("input", updateTotal);
});

/* 送出表單後提示 + 刷新 */
if (orderForm) {
    orderForm.addEventListener("submit", function () {

        setTimeout(() => {
            alert("🦀 訂購成功！感謝您的訂購，我們將盡快為您準備新鮮海產！");
            location.reload();
        }, 1500);

    });
}