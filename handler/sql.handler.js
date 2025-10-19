const connectForm = document.getElementById("connect-form");
const connectCard = document.getElementById("connect-card"); 
const dashboard = document.getElementById("dashboard"); 
const logoutBtn = document.getElementById("logout-btn"); 
const queryForm = document.getElementById("query-form");
const resultsContainer = document.getElementById("results");
const statusArea = document.getElementById('status')
const addDbForm = document.getElementById("add-db-form");
const addUserForm = document.getElementById("add-user-form");
const addTableForm = document.getElementById("add-table-form");


const API_URL = "http://localhost:3000";

function showStatus(message, error = false) {
  let alertClass;
  if (error) {
    alertClass = "alert-danger";
  } else {
    alertClass = "alert-success";
  }
  statusArea.innerHTML = `<div class="alert ${alertClass} my-3"> ${message} </div>`
}

async function handleFormSubmit(url, data, form) {
    resultsContainer.textContent = 'Executing...';
    try {
        const response = await fetch(`${API_URL}${url}`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(data),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        
        resultsContainer.textContent = JSON.stringify(result, null, 2);
        showStatus(result.message || "Operation successful!");
        form.reset(); 

    } catch (error) {
        resultsContainer.textContent = "Operation failed.";
        showStatus(error.message, true)
    }
}

connectForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    const data = {
        host: document.getElementById("host").value,
        user: document.getElementById("user").value,
        password: document.getElementById("password").value,
    };
    try {
        const response = await fetch(`${API_URL}/connect`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(data),
        });
        const result = await response.json()
        if (!response.ok) throw new Error(result.error)
        
        showStatus(result.message);
        
        connectCard.style.display = "none";
        dashboard.style.display = "block";
        logoutBtn.style.display = "block";

    } catch (error) {
        showStatus(error.message, true)
    }
});

logoutBtn.addEventListener("click", () => {
    connectCard.style.display = "block"
    dashboard.style.display = "none"
    logoutBtn.style.display = "none"

    statusArea.innerHTML = ""
    resultsContainer.textContent = "Result";
    document.getElementById("password").value = ""
});


queryForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = { 
        query: document.getElementById("query").value,
        params: [] 
    };
    resultsContainer.textContent = "Executing..."
    try {
        const response = await fetch(`${API_URL}/query`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        resultsContainer.textContent = JSON.stringify(result, null, 2);
        showStatus("Query executed successfully!")
    } catch (error) {
        resultsContainer.textContent = "Query failed."
        showStatus(error.message, true)
    }
});

addDbForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = { dbName: document.getElementById("dbName").value };
    handleFormSubmit('/add-db', data, addDbForm);
});

addUserForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
        newUser: document.getElementById("newUser").value,
        newPass: document.getElementById("newPass").value,
        dbPrivileges: document.getElementById("dbPrivileges").value,
    };
    handleFormSubmit('/add-user', data, addUserForm);
});

addTableForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
        selectedDb: document.getElementById("selectedDb").value,
        tableName: document.getElementById("tableName").value,
    };
    handleFormSubmit('/add-table', data, addTableForm);
});