let users = JSON.parse(localStorage.getItem("users")) || [];
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let revenue = localStorage.getItem("revenue") || 0;

let isLogin = true;

function toggleAuth() {
    isLogin = !isLogin;
    document.querySelector(".authBox h2").innerText = isLogin ? "Login" : "Signup";
}

function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (isLogin) {
        let user = users.find(x => x.u === u && x.p === p);
        if (user) {
            startDashboard();
        } else {
            alert("Invalid login");
        }
    } else {
        users.push({u, p});
        localStorage.setItem("users", JSON.stringify(users));
        alert("Account created");
    }
}

function startDashboard() {
    document.getElementById("authContainer").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    loadData();
}

function logout() {
    location.reload();
}

function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

/* CLIENTS */
function addClient() {
    let name = document.getElementById("clientName").value;
    clients.push(name);
    localStorage.setItem("clients", JSON.stringify(clients));
    loadData();
}

function loadClients() {
    let list = document.getElementById("clientList");
    list.innerHTML = "";
    clients.forEach(c => {
        let li = document.createElement("li");
        li.innerText = c;
        list.appendChild(li);
    });
}

/* EMPLOYEES */
function addEmployee() {
    let name = document.getElementById("employeeName").value;
    employees.push(name);
    localStorage.setItem("employees", JSON.stringify(employees));
    loadData();
}

function loadEmployees() {
    let list = document.getElementById("employeeList");
    list.innerHTML = "";
    employees.forEach(e => {
        let li = document.createElement("li");
        li.innerText = e;
        list.appendChild(li);
    });
}

/* FINANCE */
function addRevenue() {
    let amt = parseInt(document.getElementById("amount").value);
    revenue = parseInt(revenue) + amt;
    localStorage.setItem("revenue", revenue);
    loadData();
}

/* LOAD */
function loadData() {
    document.getElementById("revenue").innerText = revenue;
    document.getElementById("clientCount").innerText = clients.length;
    document.getElementById("employeeCount").innerText = employees.length;

    loadClients();
    loadEmployees();
}