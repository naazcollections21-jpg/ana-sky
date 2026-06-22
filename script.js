const USERNAME = "admin";
const PASSWORD = "1234";

let entries = JSON.parse(localStorage.getItem("anaSkyData")) || [];

/* LOGIN */
function login() {

    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if(user === USERNAME && pass === PASSWORD){

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainApp").style.display = "block";

        renderData();

    }else{
        alert("Wrong Username or Password");
    }
}

/* LOGOUT */
function logout(){

    if(confirm("Logout করতে চান?")){

        document.getElementById("mainApp").style.display = "none";
        document.getElementById("loginPage").style.display = "flex";
    }
}

/* SAVE DATA */
function saveData(){
    localStorage.setItem("anaSkyData", JSON.stringify(entries));
}

/* ADD ENTRY */
function addEntry(){

    let date = document.getElementById("date").value;
    let name = document.getElementById("name").value.trim();
    let purpose = document.getElementById("purpose").value.trim();
    let amount = Number(document.getElementById("amount").value);

    let paymentMethod =
    document.getElementById("paymentMethod").value;

    let type =
    document.getElementById("type").value;

    if(!date || !name || !purpose || amount <= 0){

        alert("সব তথ্য পূরণ করুন");

        return;
    }

    entries.push({
        date,
        name,
        purpose,
        amount,
        paymentMethod,
        type
    });

    saveData();

    clearFields();

    renderData();
}

/* CLEAR */
function clearFields(){

    document.getElementById("name").value = "";
    document.getElementById("purpose").value = "";
    document.getElementById("amount").value = "";

    document.getElementById("name").focus();
}

/* DELETE */
function deleteEntry(index){

    if(confirm("Delete করবেন?")){

        entries.splice(index,1);

        saveData();

        renderData();
    }
}

/* EDIT */
function editEntry(index){

    let item = entries[index];

    document.getElementById("date").value =
    item.date;

    document.getElementById("name").value =
    item.name;

    document.getElementById("purpose").value =
    item.purpose;

    document.getElementById("amount").value =
    item.amount;

    document.getElementById("paymentMethod").value =
    item.paymentMethod;

    document.getElementById("type").value =
    item.type;

    entries.splice(index,1);

    saveData();

    renderData();
}

/* TABLE + REPORT */
function renderData(){

    let search =
    document.getElementById("search")
    .value
    .toLowerCase();

    let list =
    document.getElementById("list");

    list.innerHTML = "";

    let credit = 0;
    let debit = 0;
    let total = 0;

    entries.forEach((item,index)=>{

        if(
            item.name.toLowerCase().includes(search)
            ||
            item.purpose.toLowerCase().includes(search)
        ){

            total++;

            if(item.type === "Credit"){
                credit += item.amount;
            }else{
                debit += item.amount;
            }

            list.innerHTML += `
            <tr>

            <td>${item.date}</td>

            <td>${item.name}</td>

            <td>${item.purpose}</td>

            <td>₹${item.amount}</td>

            <td>${item.paymentMethod}</td>

            <td>${item.type}</td>

            <td>

            <button
            class="edit-btn"
            onclick="editEntry(${index})">
            Edit
            </button>

            <button
            class="delete-btn"
            onclick="deleteEntry(${index})">
            Delete
            </button>

            </td>

            </tr>
            `;
        }

    });

    document.getElementById("credit").innerText =
    "₹" + credit;

    document.getElementById("debit").innerText =
    "₹" + debit;

    document.getElementById("balance").innerText =
    "₹" + (credit - debit);

    document.getElementById("totalEntries").innerText =
    total;
}

/* EXCEL EXPORT */
function exportExcel(){

    let csv =
    "Date,Customer,Purpose,Amount,Payment,Type\n";

    entries.forEach(item=>{

        csv +=
        `${item.date},${item.name},${item.purpose},${item.amount},${item.paymentMethod},${item.type}\n`;

    });

    let blob =
    new Blob(
        [csv],
        {type:"text/csv;charset=utf-8;"}
    );

    let link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "AnaSky_Report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}

/* AUTO DATE + KEYBOARD */
window.onload = function(){

    let today =
    new Date()
    .toISOString()
    .split("T")[0];

    document.getElementById("date").value =
    today;

    renderData();

    const fields = [

        document.getElementById("date"),

        document.getElementById("name"),

        document.getElementById("purpose"),

        document.getElementById("amount"),

        document.getElementById("paymentMethod"),

        document.getElementById("type")

    ];

    fields.forEach((field,index)=>{

        field.addEventListener("keydown",function(e){

            if(e.key==="Enter"){

                e.preventDefault();

                if(index < fields.length-1){

                    fields[index+1].focus();

                }else{

                    addEntry();

                }
            }

            if(
                e.key==="ArrowRight" &&
                index < fields.length-1
            ){

                fields[index+1].focus();
            }

            if(
                e.key==="ArrowLeft" &&
                index > 0
            ){

                fields[index-1].focus();
            }

        });

    });

};