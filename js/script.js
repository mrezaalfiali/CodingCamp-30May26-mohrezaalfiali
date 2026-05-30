const form = document.getElementById("expenseForm");
const transactionList = document.getElementById("transactionList");
const balanceEl = document.getElementById("balance");
const sortBy = document.getElementById("sortBy");

const totalTransactionsEl =
document.getElementById("totalTransactions");

const monthlySpendingEl =
document.getElementById("monthlySpending");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let chart;

form.addEventListener("submit", function(e){

    e.preventDefault();

    const itemName =
    document.getElementById("itemName").value.trim();

    const amount =
    document.getElementById("amount").value;

    const category =
    document.getElementById("category").value;

    if(!itemName || !amount || !category){

        alert("Please fill all fields.");

        return;
    }

    transactions.push({

        id: Date.now(),

        itemName,

        amount: Number(amount),

        category,

        date: new Date().toISOString()

    });

    saveData();

    renderData();

    form.reset();

});

function saveData(){

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

function deleteTransaction(id){

    transactions =
    transactions.filter(
        item => item.id !== id
    );

    saveData();

    renderData();

}

function formatCurrency(value){

    return new Intl.NumberFormat(
        "en-US",
        {
            style:"currency",
            currency:"USD"
        }
    ).format(value);

}

function updateBalance(){

    const total =
    transactions.reduce(
        (sum,item)=>sum+item.amount,
        0
    );

    balanceEl.textContent =
    formatCurrency(total);

}

function updateMonthlySummary(){

    const currentMonth =
    new Date().getMonth();

    const currentYear =
    new Date().getFullYear();

    const monthlyTotal =
    transactions
    .filter(item => {

        const date =
        new Date(item.date);

        return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
        );

    })
    .reduce(
        (sum,item)=>sum+item.amount,
        0
    );

    totalTransactionsEl.textContent =
    transactions.length;

    monthlySpendingEl.textContent =
    formatCurrency(monthlyTotal);

}

function updateChart(){

    const categoryTotals = {};

    transactions.forEach(item => {

        if(!categoryTotals[item.category]){
            categoryTotals[item.category] = 0;
        }

        categoryTotals[item.category] += item.amount;

    });

    const labels =
    Object.keys(categoryTotals);

    const values =
    Object.values(categoryTotals);

    if(chart){
        chart.destroy();
    }

    chart = new Chart(

        document.getElementById("expenseChart"),

        {
            type:"pie",

            data:{
                labels:labels,

                datasets:[
                    {
                        data:values
                    }
                ]
            }
        }

    );

}

function renderData(){

    let data = [...transactions];

    if(sortBy.value === "amount"){

        data.sort(
            (a,b)=>b.amount-a.amount
        );

    }

    if(sortBy.value === "category"){

        data.sort(
            (a,b)=>
            a.category.localeCompare(
                b.category
            )
        );

    }

    transactionList.innerHTML = "";

    data.forEach(item => {

        transactionList.innerHTML += `

        <div class="transaction-item ${item.amount > 500 ? 'high-spending' : ''}">

            <div>

                <strong>${item.itemName}</strong>

                <br>

                ${formatCurrency(item.amount)}

                <br>

                <span class="badge">
                    ${item.category}
                </span>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${item.id})">

                Delete

            </button>

        </div>

        `;

    });

    updateBalance();

    updateChart();

    updateMonthlySummary();

}

sortBy.addEventListener(
    "change",
    renderData
);

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );

        localStorage.setItem(
            "darkMode",
            document.body.classList.contains(
                "dark"
            )
        );

    }
);

if(
    localStorage.getItem(
        "darkMode"
    ) === "true"
){
    document.body.classList.add(
        "dark"
    );
}

renderData();