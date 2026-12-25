const expenseForm=document.getElementById("expense-form");
const expenseList=document.getElementById("expense-list");
const descriptionInput=document.getElementById("description");
const amountInput=document.getElementById("amount");
const dateInput=document.getElementById("date");
const categoryInput=document.getElementById("category");
const submitButton=document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit");

let expenses=JSON.parse(localStorage.getItem("expenses")) || [];
let editingId=null;

function saveExpenses(){
    localStorage.setItem("expenses",JSON.stringify(expenses))
}

function displayExpenses(){
    expenseList.innerHTML="";
    if(expenses.length===0){
        expenseList.textContent="No Expenses Added"
    }

    expenses.forEach(expense => {
        const expenseItem=document.createElement("div");
        expenseItem.classList.add("expense-item");
        const details=document.createElement("div")
        details.textContent=
            `${expense.description} | ₹${expense.amount} | ${expense.category} | ${expense.date}`;
        const editbtn=document.createElement("button");
        editbtn.innerHTML="<i class="fa-solid fa-pen"></i>Edit";

        editbtn.addEventListener("click",()=>{
            editExpense(expense.id);
        })

        const deletebtn=document.createElement("button");
        deletebtn.innerHTML="<i class="fa-solid fa-trash"></i>Delete";

        deletebtn.addEventListener("click",()=>{
            deleteExpense(expense.id);
        })
        expenseItem.append(details,editbtn,deletebtn);
        expenseList.appendChild(expenseItem)
    });
}

expenseForm.addEventListener("submit",event=>{
    event.preventDefault();
    const expense={
        id:editingId||Date.now(),
        description:descriptionInput.value.trim(),
        amount:Number(amountInput.value),
        date:dateInput.value,
        category:categoryInput.value
    };
    if(
        !expense.description||
        !expense.amount||
        expense.amount<=0||
        !expense.date||
        !expense.category
    ){
        alert("Please fill all fields correctly!");
        return;
    }
    if(editingId!==null){
        const index=expenses.findIndex(
            item=>item.id===editingId
        )
        expenses[index]=expense;
        editingId=null;
        cancelEditBtn.hidden=true;
    }else{
        expenses.push(expense)
    }
    saveExpenses();
    displayExpenses();
    expenseForm.reset();
})

function editExpense(id){
    const expense=expenses.find(item=>item.id===id);
    descriptionInput.value=expense.description;
    amountInput.value=expense.amount;
    dateInput.value=expense.date;
    categoryInput.value=expense.category;
    editingId=id;
    submitButton.innerHTML="<i class="fa-solid fa-cloud-arrow-up"></i>Update Expense";
    cancelEditBtn.hidden=false;
}