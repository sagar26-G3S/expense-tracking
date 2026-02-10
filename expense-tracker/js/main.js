const form = document.getElementById("expense-form");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const list = document.getElementById("expense-list");
const totalEl = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

function renderExpenses() {
    list.innerHTML = "";
    total = 0;

    expenses.forEach((expense, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${expense.name}
            <span>₹${expense.amount}</span>
            <button class="delete">X</button>
        `;

        li.querySelector(".delete").addEventListener("click", () => {
            expenses.splice(index, 1);
            localStorage.setItem("expenses", JSON.stringify(expenses));
            renderExpenses();
        });

        list.appendChild(li);
        total += expense.amount;
    });

    totalEl.textContent = total;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value;
    const amount = Number(amountInput.value);

    expenses.push({ name, amount });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();

    nameInput.value = "";
    amountInput.value = "";
});

renderExpenses();
