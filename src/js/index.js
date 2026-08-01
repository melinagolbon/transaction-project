const getTransactionBtn = document.querySelector(".get-transaction");
const searchBox = document.querySelector(".search-box");
const searchBoxInput = document.querySelector(".search-box input");
const transactionList = document.querySelector(".transaction-list");
const transactionBody = document.querySelector("tbody");
const sortDataPrice = document.querySelector(".sort-price");
const sortDataDate = document.querySelector(".sort-date");
const priceSortIcon = document.querySelector(".price-sort-icon");
const dateSortIcon = document.querySelector(".date-sort-icon");



const getTransaction = async () =>{
    const response = await fetch ("http://localhost:3000/transactions");
    const transactions = await response.json();
    console.log(transactions);
    displayTransactions(transactions);
};


const displayTransactions = (transactions) => {
    
    getTransactionBtn.classList.add("hidden");
    searchBox.classList.remove("hidden");
    transactionList.classList.remove("hidden");

    transactionBody.innerHTML = "";

    transactions.forEach((transaction) => {
        transactionBody.innerHTML += `
            <tr>
                <td>${transaction.id}</td>
                <td class="${transaction.type === 'افزایش اعتبار' ? 'credit' : 'debit'}">
                ${transaction.type}</td>
                <td>${transaction.price}</td>
                <td>${transaction.refId}</td>
                <td>${transaction.date}</td>
            </tr>
        `;
    });
};

let priceOrder = "asc";

const sortPrice = async () => {
    if (priceOrder==="asc"){
        const sortTransaction = await fetch ("http://localhost:3000/transactions?_sort=price&_order=asc");
        const sortTransactions = await sortTransaction.json();
        displayTransactions(sortTransactions);
        priceOrder = "desc";
        priceSortIcon.classList.toggle("rotate");
    }
    else{
        const descendingTransaction = await fetch ("http://localhost:3000/transactions?_sort=price&_order=desc");
        const descendingTransactions = await descendingTransaction.json();
        displayTransactions(descendingTransactions);
        priceOrder = "asc";
        priceSortIcon.classList.toggle("rotate");
    }
}

let dateOrder = "asc";
const sortDate = async () => {
    if (dateOrder ==="asc"){
        const sortTransactionDate = await fetch ("http://localhost:3000/transactions?_sort=date&_order=asc");
        const sortTransactionDates = await sortTransactionDate.json();
        displayTransactions(sortTransactionDates);
        dateOrder = "desc";
        dateSortIcon.classList.toggle("rotate");

    }
    else{
        const descendingTransactionDate = await fetch ("http://localhost:3000/transactions?_sort=date&_order=desc");
        const descendingTransactionDates = await descendingTransactionDate.json();
        displayTransactions(descendingTransactionDates);
        dateOrder = "asc";
        dateSortIcon.classList.toggle("rotate");
        
    }
}
const searchRefId = async ()=> {
        const refIdInput = searchBoxInput.value;
        const findRefId = await fetch (`http://localhost:3000/transactions?refId_like=${refIdInput}`);
        const refIds = await findRefId.json();
        displayTransactions(refIds);

};

getTransactionBtn.addEventListener("click", getTransaction);
sortDataPrice.addEventListener("click", sortPrice);
sortDataDate.addEventListener("click", sortDate);
searchBoxInput.addEventListener("keyup", searchRefId);




