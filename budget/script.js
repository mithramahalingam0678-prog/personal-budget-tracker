
const form = document.getElementById("budget-form");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Add transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const transaction = {
        id: Date.now(),
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value
    };

    if (!transaction.description ||
        !Number.isFinite(transaction.amount) ||
        transaction.amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    transactions.push(transaction);

    saveData();
    updateBudget();

    form.reset();
});

// Save data
function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update budget
function updateBudget() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

    });

    let balance = income - expense;

    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    incomeDisplay.textContent = "₹" + income.toFixed(2);
    expenseDisplay.textContent = "₹" + expense.toFixed(2);

    displayTransactions();
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<li>No transactions yet!</li>";
        return;
    }

    transactions.forEach(function(item) {

        const li = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            item.description + " - " +
            (item.type === "income" ? "+" : "-") +
            "₹" + item.amount.toFixed(2);

        details.style.color =
            item.type === "income" ? "green" : "red";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);

    });
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    updateBudget();
}

// Initial display
updateBudget();
