alert("SCRIPT STARTED");
window.onerror = function(message, source, line) {
    alert("JavaScript Error: " + message + " | Line: " + line);
};
// ==================================
// CUSTOMER FUNCTIONS
// ==================================


let editingSaleId = null;
// Get saved customers
function getCustomers() {
    return JSON.parse(
        localStorage.getItem("customers") || "[]"
    );
}

// Generate automatic Customer ID
function generateCustomerId() {
    let customers = getCustomers();
    let number = customers.length + 1;

    return "CUST-" + String(number).padStart(4, "0");
}

// Show next Customer ID
function showNextId() {
    let idField = document.getElementById("newCustomerId");

    if (idField) {
        idField.value = generateCustomerId();
    }
}

// Register Customer
document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let customers = getCustomers();

    let name = document.getElementById("newCustomerName")
        .value.trim();

    if (name === "") {
        alert("Please enter Customer Name");
        return;
    }

    let customer = {
        id: generateCustomerId(),
        name: name,
        address: document.getElementById("newAddress").value,
        mobile: document.getElementById("newMobile").value
    };

    customers.push(customer);

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

    alert("Customer Registered Successfully!");

    this.reset();

    showNextId();
    loadCustomers();
});


// Load Customers in Dropdown
function loadCustomers() {

    let customers = getCustomers();

    let list = document.getElementById("customerList");

    list.innerHTML =
        '<option value="">Select Customer</option>';

    customers.forEach(function(customer) {

        let option = document.createElement("option");

        option.value = customer.id;
        option.textContent = customer.name;

        list.appendChild(option);

    });

    document.getElementById("saleCustomerId").value = "";
}

// CUSTOMER NAME SELECTION
const customerDropdown = document.getElementById("customerList");

if (customerDropdown) {

    customerDropdown.addEventListener("change", function() {

        let customerId = this.value;

        document.getElementById("saleCustomerId").value = customerId;

    });

}

// Customer Selection
function selectCustomer() {

    let list = document.getElementById("customerList");

    let selectedId = list.value;

    document.getElementById("saleCustomerId").value =
        selectedId;
}




// ==================================
// PAGE NAVIGATION
// ==================================

// Open Sale Page
function openSalePage() {

    document.getElementById("registrationPage").hidden = true;
    document.getElementById("registrationPage").style.display = "none";

    document.getElementById("brandPage").hidden = true;
    document.getElementById("brandPage").style.display = "none";

    let history = document.getElementById("salesHistoryPage");
    history.hidden = true;
    history.style.display = "none";

    let details = document.getElementById("saleDetails");
    details.hidden = true;
    details.style.display = "none";

    let sale = document.getElementById("salePage");
    sale.hidden = false;
    sale.style.display = "block";

    document.getElementById("saleDetailsContent").innerHTML = "";

    loadCustomers();
}
// Open Registration Page
function openRegistration() {

    document.getElementById("salePage").hidden = true;
    document.getElementById("registrationPage").hidden = false;

    document.getElementById("registrationForm").reset();

    showNextId();
}


// ==================================
// SALE TABLE FUNCTIONS
// ==================================

// Add New Sale Row

function addSaleRow() {

    let tbody = document.getElementById("saleTableBody");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" class="bid"></td>
        <td><input type="text" class="brand" readonly></td>
        <td><input type="number" class="priceCfc" value="0"></td>
        <td><input type="number" class="qtyCfc" value="0"></td>
        <td><input type="number" class="pricePkt" value="0"></td>
        <td><input type="number" class="qtyPkt" value="0"></td>
        <td class="amount">0.00</td>

        <td><input type="number" class="deposit" value="0"></td>
        <td><input type="number" class="extraPmt" value="0"></td>

        <td class="totalDeposit">0.00</td>
        <td class="balance">0.00</td>
        <td>
    <input type="text" class="remarks"
           placeholder="Enter Remarks">
        </td>
        <td>
            <button type="button"
                onclick="deleteSaleRow(this)">X</button>
        </td>
    `;

    tbody.appendChild(row);
}



// Calculate Row Amount

function calculateRow(row) {

    let p1 = Number(row.querySelector(".priceCfc").value);
    let q1 = Number(row.querySelector(".qtyCfc").value);

    let p2 = Number(row.querySelector(".pricePkt").value);
    let q2 = Number(row.querySelector(".qtyPkt").value);

    let deposit = Number(row.querySelector(".deposit").value);
    let extra = Number(row.querySelector(".extraPmt").value);

    let amount = (p1 * q1) + (p2 * q2);

    let totalDeposit = deposit + extra;

    let balance = amount - totalDeposit;

    row.querySelector(".amount").textContent =
        amount.toFixed(2);

    row.querySelector(".totalDeposit").textContent =
        totalDeposit.toFixed(2);

    row.querySelector(".balance").textContent =
        balance.toFixed(2);

    updateGrandTotal();
}



// Input Event
document.getElementById("saleTableBody")
.addEventListener("input", function(event) {

    let row = event.target.closest("tr");

    if (row) {
        calculateRow(row);
    }
});


// Delete Row
function deleteSaleRow(button) {

    button.closest("tr").remove();

    updateGrandTotal();
}


// Update Grand Total
function updateGrandTotal() {
    let total = 0;
    let depositTotal = 0;
    let extraTotal = 0;
    let balanceTotal = 0;

    document.querySelectorAll("#saleTableBody tr").forEach(function(row) {
        total += Number(row.querySelector(".amount").textContent);
        depositTotal += Number(row.querySelector(".deposit").value);
        extraTotal += Number(row.querySelector(".extraPmt").value);
        balanceTotal += Number(row.querySelector(".balance").textContent);
    });

    document.getElementById("grandTotal").textContent =
        "₹" + total.toFixed(2);

    document.getElementById("summaryDeposit").textContent =
        "₹" + depositTotal.toFixed(2);

    document.getElementById("summaryExtra").textContent =
        "₹" + extraTotal.toFixed(2);

    document.getElementById("summaryBalance").textContent =
        "₹" + balanceTotal.toFixed(2);

}




// ==================================
// INITIAL SETUP
// ==================================

showNextId();
loadCustomers();

// Add first row automatically
addSaleRow();



// ==================================
// BRAND MASTER
// ==================================

// Get saved brands
function getBrands() {
    return JSON.parse(
        localStorage.getItem("brands") || "[]"
    );
}

// Open Brand Master
function openBrandPage() {

    document.getElementById("salePage").hidden = true;
    document.getElementById("salePage").style.display = "none";

    document.getElementById("registrationPage").hidden = true;
    document.getElementById("registrationPage").style.display = "none";

    document.getElementById("salesHistoryPage").hidden = true;
    document.getElementById("salesHistoryPage").style.display = "none";

    document.getElementById("brandPage").hidden = false;
    document.getElementById("brandPage").style.display = "block";
}

// Save Brand
document.getElementById("brandForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let brands = getBrands();

    if (brands.length >= 50) {
        alert("Maximum 50 Brands Allowed!");
        return;
    }

    let id = document.getElementById("brandId").value.trim();

    let name = document.getElementById("brandName").value.trim();

    let priceCfc = Number(
        document.getElementById("brandPriceCfc").value
    );

    let pricePkt = Number(
        document.getElementById("brandPricePkt").value
    );

    // Check duplicate B ID
    if (brands.some(brand => brand.id === id)) {
        alert("This B ID Already Exists!");
        return;
    }

    let brand = {
        id: id,
        name: name,
        priceCfc: priceCfc,
        pricePkt: pricePkt
    };

    brands.push(brand);

    localStorage.setItem(
        "brands",
        JSON.stringify(brands)
    );

    alert("Brand Saved Successfully!");

    this.reset();
});



// ==================================
// AUTOMATIC BRAND DETAILS
// ==================================

document.getElementById("saleTableBody")
.addEventListener("input", function(event) {

    // Check B ID input
    if (!event.target.classList.contains("bid")) {
        return;
    }

    let row = event.target.closest("tr");

    let bid = event.target.value.trim();

    let brands = getBrands();

    // Find Brand by B ID
    let brand = brands.find(function(item) {
        return item.id === bid;
    });

    if (brand) {

        row.querySelector(".brand").value = brand.name;

        row.querySelector(".priceCfc").value =
            brand.priceCfc;

        row.querySelector(".pricePkt").value =
            brand.pricePkt;

        calculateRow(row);

    } else {

        row.querySelector(".brand").value = "";
        row.querySelector(".priceCfc").value = 0;
        row.querySelector(".pricePkt").value = 0;

        calculateRow(row);
    }

});




function saveSale() {

    let customerId = document.getElementById("saleCustomerId").value;
    let customerList = document.getElementById("customerList");

    if (customerId === "" || customerList.selectedIndex === -1) {
        alert("Please Select Customer!");
        return;
    }

    let customerName =
        customerList.options[customerList.selectedIndex].text;

    let items = [];

    document.querySelectorAll("#saleTableBody tr").forEach(function(row) {

        let item = {
            bid: row.querySelector(".bid").value,
            brand: row.querySelector(".brand").value,
            priceCfc: row.querySelector(".priceCfc").value,
            qtyCfc: row.querySelector(".qtyCfc").value,
            pricePkt: row.querySelector(".pricePkt").value,
            qtyPkt: row.querySelector(".qtyPkt").value,
            amount: row.querySelector(".amount").textContent,
            deposit: row.querySelector(".deposit").value,
            extraPmt: row.querySelector(".extraPmt").value,
            totalDeposit: row.querySelector(".totalDeposit").textContent,
            balance: row.querySelector(".balance").textContent,
            remarks: row.querySelector(".remarks").value
        };

        items.push(item);
    });

    let sales = JSON.parse(
        localStorage.getItem("sales") || "[]"
    );

    if (editingSaleId !== null) {

        let index = sales.findIndex(function(sale) {
            return Number(sale.saleId) === Number(editingSaleId);
        });

        if (index === -1) {
            alert("Sale Not Found!");
            return;
        }

        sales[index].customerId = customerId;
        sales[index].customerName = customerName;
        sales[index].items = items;

        localStorage.setItem("sales", JSON.stringify(sales));

        console.log("Saved Sale Time:", sale.time);
alert("Saved Time: " + sale.time);

        editingSaleId = null;
      document.getElementById("saveSaleBtn").textContent = "Save Sale";

        alert("Sale Updated Successfully!");
      openSalesHistory();

    } else {

        let sale = {
            saleId: Date.now(),
            customerId: customerId,
            customerName: customerName,
            date: new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
}),
time: new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
}),
items: items
        };

        sales.push(sale);

        localStorage.setItem("sales", JSON.stringify(sales));

        alert("Sale Saved Successfully!");
    }

    document.getElementById("saleTableBody").innerHTML = "";

    addSaleRow();

    updateGrandTotal();
    openSalesHistory();

}



function openSalesHistory() {

    document.getElementById("salePage").hidden = true;
    document.getElementById("salePage").style.display = "none";

    document.getElementById("registrationPage").hidden = true;
    document.getElementById("brandPage").hidden = true;

    let history = document.getElementById("salesHistoryPage");
    history.hidden = false;
    history.style.display = "block";

    let details = document.getElementById("saleDetails");
    details.hidden = true;
    details.style.display = "none";

    loadSalesHistory();
}



function loadSalesHistory() {

    let sales = JSON.parse(
        localStorage.getItem("sales") || "[]"
    );

    let tbody = document.getElementById("salesHistoryBody");

    tbody.innerHTML = "";

    sales.forEach(function(sale) {

        let total = 0;
        let deposit = 0;
        let extra = 0;
        let balance = 0;

        sale.items.forEach(function(item) {

            total += Number(item.amount);
            deposit += Number(item.deposit);
            extra += Number(item.extraPmt);
            balance += Number(item.balance);

        });

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${sale.saleId}</td>
            <td>${sale.date}</td>
            <td>${sale.time || "Old Record"}</td>
            <td>${sale.customerId}</td>
            <td>${sale.customerName}</td>
            <td>${total.toFixed(2)}</td>
            <td>${deposit.toFixed(2)}</td>
            <td>${extra.toFixed(2)}</td>
            <td>${balance.toFixed(2)}</td>
            <td>
                <button type="button" class="viewSaleBtn">
                    View
                </button>

                <button type="button" class="editSaleBtn">
                    Edit
                </button>

                <button type="button" class="deleteSaleBtn">
                    Delete
                </button>
            </td>
        `;

        // VIEW BUTTON
        row.querySelector(".viewSaleBtn")
        .addEventListener("click", function() {

            viewSaleDetails(Number(sale.saleId));

        });

        // EDIT BUTTON
        row.querySelector(".editSaleBtn")
        .addEventListener("click", function() {

            editSale(sale.saleId);

        });

        // DELETE BUTTON
        row.querySelector(".deleteSaleBtn")
        .addEventListener("click", function() {

            showDeleteConfirmation(sale.saleId);

        });

        tbody.appendChild(row);
    });
    updateHistorySummary();
}

function updateHistorySummary() {

    let rows = document.querySelectorAll(
        "#salesHistoryBody tr"
    );

    let total = 0;
    let deposit = 0;
    let online = 0;
    let balance = 0;

    rows.forEach(function(row) {

        if (row.style.display === "none") return;

        let cells = row.querySelectorAll("td");

        total += Number(cells[5].textContent) || 0;
        deposit += Number(cells[6].textContent) || 0;
        online += Number(cells[7].textContent) || 0;
        balance += Number(cells[8].textContent) || 0;

    });

    document.getElementById("historyTotal").textContent =
        total.toFixed(2);

    document.getElementById("historyCash").textContent =
        deposit.toFixed(2);

    document.getElementById("historyOnline").textContent =
        online.toFixed(2);

    document.getElementById("historyBalance").textContent =
        balance.toFixed(2);
}

function searchSalesHistory() {

    let searchText = document.getElementById("searchSales")
        .value.toLowerCase().trim();

    let fromDate = document.getElementById("fromSaleDate").value;
    let toDate = document.getElementById("toSaleDate").value;

    let rows = document.querySelectorAll("#salesHistoryBody tr");

    rows.forEach(function(row) {

        let saleId = row.cells[0].textContent.toLowerCase();
        let saleDate = row.cells[1].textContent.trim();
       let customerId = row.cells[3].textContent.toLowerCase();
let customerName = row.cells[4].textContent.toLowerCase();

        let parts = saleDate.split(/[\/.-]/);
        let formattedDate = "";

        if (parts.length === 3) {
            if (parts[0].length === 4) {
                formattedDate = parts[0] + "-" +
                    parts[1].padStart(2, "0") + "-" +
                    parts[2].padStart(2, "0");
            } else {
                formattedDate = parts[2] + "-" +
                    parts[1].padStart(2, "0") + "-" +
                    parts[0].padStart(2, "0");
            }
        }

        let matchesSearch =
            saleId.includes(searchText) ||
            customerId.includes(searchText) ||
            customerName.includes(searchText);

        let matchesFrom =
            fromDate === "" || formattedDate >= fromDate;

        let matchesTo =
            toDate === "" || formattedDate <= toDate;

        row.style.display =
            matchesSearch && matchesFrom && matchesTo
                ? ""
                : "none";

    });

    updateHistorySummary();
}


// DATE FILTER
function filterSalesByDate() {
    searchSalesHistory();
}


// CLEAR DATE FILTER
function clearSaleDateFilter() {

    document.getElementById("fromSaleDate").value = "";
    document.getElementById("toSaleDate").value = "";

    searchSalesHistory();
}




function deleteSale(saleId) {

    let sales = JSON.parse(
        localStorage.getItem("sales") || "[]"
    );

    sales = sales.filter(function(sale) {
        return Number(sale.saleId) !== Number(saleId);
    });

    localStorage.setItem("sales", JSON.stringify(sales));

    alert("Sale Deleted Successfully!");

    loadSalesHistory();
}

function editSale(saleId) {

    let sales = JSON.parse(
        localStorage.getItem("sales") || "[]"
    );

    let sale = sales.find(function(item) {
        return Number(item.saleId) === Number(saleId);
    });

    if (!sale) {
        alert("Sale Not Found!");
        return;
    }
  editingSaleId = sale.saleId;
  document.getElementById("saveSaleBtn").textContent = "Update Sale";

    // Open Sale Entry Page
    openSalePage();

    // Select Customer
    document.getElementById("customerList").value =
        sale.customerId;

    document.getElementById("saleCustomerId").value =
        sale.customerId;

    // Clear Existing Rows
    document.getElementById("saleTableBody").innerHTML = "";

    // Load Old Sale Items
    sale.items.forEach(function(item) {

        addSaleRow();

        let rows = document.querySelectorAll("#saleTableBody tr");

        let row = rows[rows.length - 1];

        row.querySelector(".bid").value = item.bid;
        row.querySelector(".brand").value = item.brand;
        row.querySelector(".priceCfc").value = item.priceCfc;
        row.querySelector(".qtyCfc").value = item.qtyCfc;
        row.querySelector(".pricePkt").value = item.pricePkt;
        row.querySelector(".qtyPkt").value = item.qtyPkt;
        row.querySelector(".deposit").value = item.deposit;
        row.querySelector(".extraPmt").value = item.extraPmt;
        row.querySelector(".remarks").value = item.remarks;

        calculateRow(row);

    });

    updateGrandTotal();

    alert("Sale Loaded Successfully! You can now edit it.");

}


function viewSaleDetails(saleId) {

    let sales = JSON.parse(localStorage.getItem("sales") || "[]");

    let sale = sales.find(function(item) {
        return Number(item.saleId) === Number(saleId);
    });

    if (!sale) {
        alert("Sale Not Found!");
        return;
    }

    let html = `
        <h3>Sale Details</h3>

        <p><b>Sale ID:</b> ${sale.saleId}</p>
        <p><b>Date:</b> ${sale.date}</p>
        <p><b>Customer Name:</b> ${sale.customerName}</p>
        <p><b>Customer ID:</b> ${sale.customerId}</p>

        <table border="1" width="100%">
            <tr>
                <th>B ID</th>
                <th>Brand</th>
                <th>QTY CFC</th>
                <th>QTY PKT</th>
                <th>Amount</th>
                <th>Deposit</th>
                <th>Extra</th>
                <th>Balance</th>
                <th>Remarks</th>
            </tr>
    `;

    sale.items.forEach(function(item) {
        html += `
            <tr>
                <td>${item.bid}</td>
                <td>${item.brand}</td>
                <td>${item.qtyCfc}</td>
                <td>${item.qtyPkt}</td>
                <td>${item.amount}</td>
                <td>${item.deposit}</td>
                <td>${item.extraPmt}</td>
                <td>${item.balance}</td>
                <td>${item.remarks}</td>
            </tr>
        `;
    });

    html += "</table>";

    document.getElementById("saleDetailsContent").innerHTML = html;

let printBtn = document.createElement("button");

printBtn.type = "button";
printBtn.textContent = "Print Receipt";

printBtn.addEventListener("click", function() {
    printSaleReceipt(saleId);
});

document.getElementById("saleDetailsContent")
    .appendChild(printBtn);

document.getElementById("salePage").hidden = true;
document.getElementById("salesHistoryPage").hidden = true;
document.getElementById("registrationPage").hidden = true;
document.getElementById("brandPage").hidden = true;

document.getElementById("saleDetails").hidden = false;
document.getElementById("saleDetails").style.display = "block";

document.getElementById("saleDetails")
    .scrollIntoView({ behavior: "smooth" });

}
function printSaleReceipt(saleId) {

    let sales = JSON.parse(localStorage.getItem("sales") || "[]");

    let sale = sales.find(function(item) {
        return Number(item.saleId) === Number(saleId);
    });

    if (!sale) {
        alert("Sale Not Found!");
        return;
    }

    let customers = JSON.parse(
    localStorage.getItem("customers") || "[]"
);

let customer = customers.find(function(item) {
    return item.id === sale.customerId;
});

let mobile = customer ? customer.mobile : "";
  

    let total = 0;
    let deposit = 0;
    let extra = 0;
    let balance = 0;

    let rows = "";

    sale.items.forEach(function(item) {

        total += Number(item.amount);
        deposit += Number(item.deposit);
        extra += Number(item.extraPmt);
        balance += Number(item.balance);

        
rows += `
    <tr>
        <td>${item.bid}</td>
        <td>${item.brand}</td>
        <td>${Number(item.priceCfc).toFixed(2)}</td>
        <td>${item.qtyCfc}</td>
        <td>${Number(item.pricePkt).toFixed(2)}</td>
        <td>${item.qtyPkt}</td>
        <td>${Number(item.amount).toFixed(2)}</td>
    </tr>
`;

    });

    
let receiptHTML = `
<style>

     .receipt {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    padding: 10px;
    overflow-x: auto;
}

.receipt table {
    width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    font-size: 11px;
}

.receipt th,
.receipt td {
    padding: 4px 2px;
    overflow-wrap: anywhere;
    text-align: center;
}

    .receipt {
        max-width: 800px;
        margin: auto;
        padding: 25px;
        font-family: Arial, sans-serif;
        color: #222;
        background: white;
    }

    .receipt-header {
        text-align: center;
        border-bottom: 3px solid #222;
        padding-bottom: 12px;
        margin-bottom: 20px;
    }

    .receipt-header h2 {
        font-size: 30px;
        margin: 5px;
        letter-spacing: 2px;
    }

    .receipt-header h3 {
        margin: 5px;
        font-weight: normal;
    }

    .receipt table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
    }

    .receipt th {
        background: #eeeeee;
        font-weight: bold;
    }

    .receipt th,
    .receipt td {
        border: 1px solid #555;
        padding: 9px 5px;
        text-align: center;
    }

    .receipt-summary {
        margin-top: 20px;
        text-align: right;
        line-height: 1.8;
    }

    .receipt-balance {
        font-size: 20px;
        font-weight: bold;
        border-top: 2px solid #222;
        padding-top: 8px;
    }

    .receipt-footer {
        text-align: center;
        margin-top: 30px;
    }

    .receipt-signature {
        border: none !important;
        margin-top: 50px;
    }

    .receipt-signature td {
        border: none !important;
        text-align: left;
        padding-top: 35px;
    }

    .receipt-signature td:last-child {
        text-align: right;
    }

    .receipt-info {
    display: flex;
flex-wrap: wrap;
gap: 12px;
margin: 20px 0;
    gap: 12px;
    margin: 20px 0;
}

.receipt-info p {
    width: calc(50% - 6px);
    box-sizing: border-box;
    margin: 5px 0;
    padding: 7px;
    border-bottom: 1px solid #ddd;
}

.receipt table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    font-size: 13px;
}

.receipt th {
    background: #263445;
    color: white;
    padding: 10px 6px;
    border: 1px solid #263445;
    text-align: center;
}

.receipt td {
    padding: 9px 6px;
    border: 1px solid #ccc;
    text-align: center;
}

.receipt tbody tr:nth-child(even) {
    background: #f2f5f8;
}

.receipt tbody tr:nth-child(odd) {
    background: white;
}

.receipt td:last-child {
    text-align: right;
    font-weight: bold;
}

.receipt table tr:nth-child(even) {
    background: #f2f5f8;
}

.receipt table tr:nth-child(odd) {
    background: white;
}

.receipt table th {
    background: #172536 !important;
    color: #ffffff !important;
    padding: 10px 6px;
    border: 1px solid #172536;
    font-weight: bold;
}

.receipt table td {
    border: 1px solid #ccc;
    padding: 9px 6px;
}
</style>

<div class="receipt">

    <div class="receipt-header">
        <h2>BingoSale</h2>
        <h3>SALE RECEIPT</h3>
    </div>

    <div class="receipt-info">

    <p><b>Sale ID:</b> ${sale.saleId}</p>
    <p><b>Date:</b> ${sale.date || "Not Available"}</p>

    <p><b>Customer:</b> ${sale.customerName}</p>
    <p><b>Entry Time:</b> ${sale.time || "Not Available"}</p>

    <p><b>Customer ID:</b> ${sale.customerId}</p>
    <p><b>Mobile:</b> ${mobile || "Not Available"}</p>

</div>

    <table>
        <tr>
            <th>B ID</th>
            <th>Brand</th>
            <th>Price CFC</th>
            <th>Qty CFC</th>
            <th>Price PKT</th>
            <th>Qty PKT</th>
            <th>Amount</th>
        </tr>
        ${rows}
    </table>

    <div class="receipt-summary">
        <p>Total Amount: ₹${total.toFixed(2)}</p>
        <p>Cash Deposit: ₹${deposit.toFixed(2)}</p>
        <p>Online Payment: ₹${extra.toFixed(2)}</p>
        <p class="receipt-balance">
            Balance: ₹${balance.toFixed(2)}
        </p>
    </div>

    <div class="receipt-footer">
        <p>Thank You!</p>
    </div>

    <table class="receipt-signature">
        <tr>
            <td>
                ___________________<br>
                Customer Signature
            </td>
            <td>
                ___________________<br>
                Authorized Signature
            </td>
        </tr>
    </table>
<button type="button" onclick="backToSalesHistory()">
    Back To Sales History
</button>
</div>
`;



    let content = document.getElementById("saleDetailsContent");

    content.innerHTML = receiptHTML;

  console.log("Receipt HTML:", content.innerHTML);

console.log(
    "Receipt Container:",
    document.getElementById("saleDetails").innerHTML
);

console.log(
    "Receipt Display:",
    document.getElementById("saleDetails").hidden
);

document.getElementById("salePage").hidden = true;
document.getElementById("salesHistoryPage").hidden = true;
document.getElementById("registrationPage").hidden = true;
document.getElementById("brandPage").hidden = true;

document.getElementById("saleDetails").hidden = false;
  document.getElementById("saleDetails").style.display = "block";

    printReceiptOnly();
}


function printReceiptOnly() {

    let content = document.getElementById("saleDetailsContent").innerHTML;

    let printWindow = window.open("", "_blank");

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>BingoSale Receipt</title>
            
            <style>
                body {
                    font-family: Arial, sans-serif;
                    color: #222;
                    background: white;
                    padding: 15px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }

                th, td {
                    border: 1px solid #555;
                    padding: 7px;
                    text-align: center;
                }

                th {
                    background: #eee;
                }

                .receipt {
                    max-width: 800px;
                    margin: auto;
                }

               button {
    display: inline-block;
}
@media print {
    button {
        display: none !important;
    }

    body {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    th {
        background-color: #172536 !important;
        color: #ffffff !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }
}

                @page {
                    size: A4;
                    margin: 10mm;
                }
                th {
    background: #172536 !important;
    color: #ffffff !important;
    border: 2px solid #172536 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
}

td {
    border: 1px solid #555 !important;
}

table {
    border-collapse: collapse !important;
}
@media print {
    * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    th {
        background-color: #172536 !important;
        color: white !important;
        border: 1px solid #172536 !important;
    }
}
                
            </style>
        </head>
        <body>
            ${content}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.onload = function() {
        printWindow.focus();
        printWindow.print();
    };
}


function backToSalesHistory() {

    let receipt = document.getElementById("saleDetails");

    receipt.hidden = true;
    receipt.style.display = "none";

    document.getElementById("saleDetailsContent").innerHTML = "";

    document.getElementById("salesHistoryPage").hidden = false;
    document.getElementById("salesHistoryPage").style.display = "block";

    document.getElementById("salePage").hidden = true;
    document.getElementById("registrationPage").hidden = true;
    document.getElementById("brandPage").hidden = true;

    loadSalesHistory();
}

let selectedSaleId = null;

function showDeleteConfirmation(saleId) {

    selectedSaleId = saleId;

    document.getElementById("deleteConfirmModal").hidden = false;
}

document.getElementById("confirmDeleteBtn")
.addEventListener("click", function() {

    if (selectedSaleId !== null) {

        deleteSale(selectedSaleId);

        selectedSaleId = null;
    }

    document.getElementById("deleteConfirmModal").hidden = true;

});

document.getElementById("cancelDeleteBtn")
.addEventListener("click", function() {

    selectedSaleId = null;

    document.getElementById("deleteConfirmModal").hidden = true;

});


function exportSalesPDF() {

    let rows = document.querySelectorAll(
        "#salesHistoryBody tr"
    );

    let visibleRows = [];

    rows.forEach(function(row) {

        if (row.style.display !== "none") {
            visibleRows.push(row.cloneNode(true));
        }

    });

    if (visibleRows.length === 0) {
        alert("No Sales Found!");
        return;
    }

    let report = document.createElement("div");
    report.id = "salesPDFReport";

    report.innerHTML = `
        <h2 style="text-align:center;">Bingo Sale</h2>
        <h3 style="text-align:center;">Sales History Report</h3>
        <p style="text-align:right;">
    Report Date: ${new Date().toLocaleDateString('en-IN')}
    <br>
    Report Time: ${new Date().toLocaleTimeString('en-IN')}
</p>
        <div style="
    display:flex;
    justify-content:space-between;
    margin:20px 0;
    border:1px solid black;
    padding:12px;
">
    <div>
        <b>Total Sales</b><br>
        ₹${document.getElementById("historyTotal").textContent}
    </div>

    <div>
        <b>Cash Deposit</b><br>
        ₹${document.getElementById("historyCash").textContent}
    </div>

    <div>
        <b>Online Payment</b><br>
        ₹${document.getElementById("historyOnline").textContent}
    </div>

    <div>
        <b>Total Balance</b><br>
        ₹${document.getElementById("historyBalance").textContent}
    </div>
</div>
        <table style="width:100%; border-collapse:collapse;">
            <thead>
                ${document.querySelector(
                    "#salesHistoryTable thead"
                ).innerHTML}
            </thead>
            <tbody></tbody>
        </table>
    `;

    let tbody = report.querySelector("tbody");

    visibleRows.forEach(function(row) {
        let cells = row.querySelectorAll("td");

        // Action column remove
        if (cells.length > 0) {
            cells[cells.length - 1].remove();
        }

        tbody.appendChild(row);
    });

    document.body.appendChild(report);

    window.print();

    report.remove();
}


function testPrint() {
    alert("Print Function Started!");
    window.print();
}

function importBackup() {
    document.getElementById("backupFile").click();
}

function loadBackupFile(event) {

    let file = event.target.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = function(e) {

        try {

            let backup = JSON.parse(e.target.result);

            if (!backup.customers || !backup.brands || !backup.sales) {
                alert("Invalid Backup File!");
                return;
            }

            localStorage.setItem(
                "customers",
                JSON.stringify(backup.customers)
            );

            localStorage.setItem(
                "brands",
                JSON.stringify(backup.brands)
            );

            localStorage.setItem(
                "sales",
                JSON.stringify(backup.sales)
            );

            alert("Old Data Imported Successfully!");

            location.reload();

        } catch (error) {

            alert("Backup File Error!");

        }

    };

    reader.readAsText(file);
}
