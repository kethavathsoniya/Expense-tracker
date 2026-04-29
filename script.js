let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses(){
localStorage.setItem("expenses", JSON.stringify(expenses));
}

function showExpenses(){

let list = document.getElementById("expenseList");
list.innerHTML = "";

let total = 0;

expenses.forEach((e, index)=>{

let li = document.createElement("li");

li.innerHTML = 
`${e.title} - ₹${e.amount} (${e.category}) - ${e.date} 
<button onclick="deleteExpense(${index})">Delete</button>`;

list.appendChild(li);

total += e.amount;

});

document.getElementById("totalAmount").innerText = total;

}

function addExpense(){

let title = document.getElementById("title").value;
let amount = parseFloat(document.getElementById("amount").value);
let category = document.getElementById("category").value;
let date = document.getElementById("date").value;

if(title=="" || amount=="" || category=="" || date==""){
alert("Please fill all fields");
return;
}

expenses.push({title,amount,category,date});

saveExpenses();
showExpenses();

}

function deleteExpense(index){

expenses.splice(index,1);

saveExpenses();
showExpenses();

}

function weeklyReport(){

let total = 0;
let today = new Date();

expenses.forEach(e=>{

let d = new Date(e.date);
let diff = (today-d)/(1000*60*60*24);

if(diff<=7){
total += e.amount;
}

});

document.getElementById("reportResult").innerText =
"Weekly Expense: ₹ " + total;

}

function monthlyReport(){

let total = 0;
let today = new Date();

expenses.forEach(e=>{

let d = new Date(e.date);

if(d.getMonth()==today.getMonth() &&
d.getFullYear()==today.getFullYear()){

total += e.amount;

}

});

document.getElementById("reportResult").innerText =
"Monthly Expense: ₹ " + total;

}

showExpenses();