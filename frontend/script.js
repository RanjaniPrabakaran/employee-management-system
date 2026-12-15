const token = sessionStorage.getItem("token");

let currentUser = null;

const API_URL = "/api/employees";

let employees = [];

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");

const employeeModal = new bootstrap.Modal(
    document.getElementById("employeeModal")
);

// Common API request


async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": `Bearer ${token}`
        }
    });

    if (response.status === 401) {
        logout();
        throw new Error("Session expired. Please login again");
    }

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Request failed");
    }

    return result;
}

// Escape text before displaying in HTML

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = value ?? "";
    return element.innerHTML;
}

// READ - Fetch all employees

async function fetchEmployees() {
    try {
        const result = await apiRequest(API_URL);

        employees = result.data;

        updateDashboard();
        populateDepartments();
        filterEmployees();

    } catch (error) {
        showAlert(error.message, "danger");
    }
}

// Display employees

function displayEmployees(data) {

    employeeTable.innerHTML = "";

    if (data.length === 0) {
        employeeTable.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-muted">
                    No employees found
                </td>
            </tr>
        `;
        return;
    }

    data.forEach(employee => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(employee.employeeId)}</td>
            <td>${escapeHTML(employee.name)}</td>
            <td>${escapeHTML(employee.email)}</td>
            <td>${escapeHTML(employee.department)}</td>
            <td>${escapeHTML(employee.designation)}</td>

            <td>
                ₹${Number(employee.salary).toLocaleString("en-IN")}
            </td>

            <td>
                ${escapeHTML(employee.joiningDate.split("T")[0])}
            </td>

            <td>
                <span class="badge ${
                    employee.status === "Active"
                    ? "bg-success"
                    : "bg-secondary"
                }">
                    ${escapeHTML(employee.status)}
                </span>
            </td>

            <td>
                <div class="action-buttons">

                    <button class="btn btn-sm btn-outline-primary edit-btn">
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="btn btn-sm btn-outline-danger delete-btn">
                        <i class="bi bi-trash"></i>
                    </button>

                </div>
            </td>
        `;

        row.querySelector(".edit-btn").addEventListener(
            "click", () => editEmployee(employee._id)
        );

        row.querySelector(".delete-btn").addEventListener(
            "click", () => deleteEmployee(employee._id)
        );
        
        if (currentUser?.role !== "admin") {
    row.querySelector(".edit-btn").remove();
    row.querySelector(".delete-btn").remove();
}

       employeeTable.appendChild(row);
    
    });
}

// CREATE and UPDATE

employeeForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const id = document.getElementById("mongoId").value;
    const saveButton = document.getElementById("saveButton");
    const formError = document.getElementById("formError");

    const employeeData = {
        employeeId: document.getElementById("employeeId").value.trim(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        designation: document.getElementById("designation").value.trim(),
        salary: Number(document.getElementById("salary").value),
        joiningDate: document.getElementById("joiningDate").value,
        status: document.getElementById("status").value
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    saveButton.disabled = true;
    formError.textContent = "";

    try {

        const result = await apiRequest(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employeeData)
        });

        employeeModal.hide();
        resetForm();

        showAlert(result.message, "success");

        await fetchEmployees();

    } catch (error) {

        formError.textContent = error.message;

    } finally {

        saveButton.disabled = false;
    }
});

// READ - Fetch single employee for editing

async function editEmployee(id) {

    try {

        const result = await apiRequest(`${API_URL}/${id}`);
        const employee = result.data;

        resetForm();

        document.getElementById("mongoId").value = employee._id;

        document.getElementById("employeeId").value =
            employee.employeeId;

        document.getElementById("name").value =
            employee.name;

        document.getElementById("email").value =
            employee.email;

        document.getElementById("department").value =
            employee.department;

        document.getElementById("designation").value =
            employee.designation;

        document.getElementById("salary").value =
            employee.salary;

        document.getElementById("joiningDate").value =
            employee.joiningDate.split("T")[0];

        document.getElementById("status").value =
            employee.status;

        document.getElementById("modalTitle").textContent =
            "Edit Employee";

        employeeModal.show();

    } catch (error) {

        showAlert(error.message, "danger");
    }
}

// DELETE

async function deleteEmployee(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {

        const result = await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showAlert(result.message, "success");

        await fetchEmployees();

    } catch (error) {

        showAlert(error.message, "danger");
    }
}

// Dashboard statistics

function updateDashboard() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    document.getElementById("activeEmployees").textContent =
        employees.filter(emp => emp.status === "Active").length;

    const departments = new Set(
        employees.map(emp => emp.department)
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

// Populate department dropdown

function populateDepartments() {

    const selectedDepartment = departmentFilter.value;

    const departments = [
        ...new Set(employees.map(emp => emp.department))
    ].sort();

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });

    departmentFilter.value = departments.includes(selectedDepartment)
        ? selectedDepartment
        : "";
}

// Search and filter

function filterEmployees() {

    const search = searchInput.value.toLowerCase().trim();
    const department = departmentFilter.value;

    const filtered = employees.filter(employee => {

        const matchesSearch =
            employee.name.toLowerCase().includes(search) ||
            employee.employeeId.toLowerCase().includes(search) ||
            employee.email.toLowerCase().includes(search);

        const matchesDepartment =
            department === "" ||
            employee.department === department;

        return matchesSearch && matchesDepartment;
    });

    displayEmployees(filtered);
}

searchInput.addEventListener("input", filterEmployees);

departmentFilter.addEventListener("change", filterEmployees);

// Reset form

function resetForm() {

    employeeForm.reset();

    document.getElementById("mongoId").value = "";

    document.getElementById("modalTitle").textContent =
        "Add Employee";

    document.getElementById("formError").textContent = "";
}

// Display notifications

let alertTimer;

function showAlert(message, type) {

    const alertBox = document.getElementById("alertBox");

    alertBox.innerHTML = `
        <div class="alert alert-${type}">
            ${escapeHTML(message)}
        </div>
    `;

    clearTimeout(alertTimer);

    alertTimer = setTimeout(() => {
        alertBox.innerHTML = "";
    }, 4000);
}

// Initial page load


async function initializeDashboard() {

    if (!token) {
        logout();
        return;
    }

    try {

        const result = await apiRequest(
            "/api/auth/me"
        );

        currentUser = result.user;

        document.getElementById("loggedInUser").textContent =
            currentUser.name;

        document.getElementById("loggedInRole").textContent =
            currentUser.role.toUpperCase();

        if (currentUser.role !== "admin") {

            document.querySelectorAll(".admin-only")
                .forEach(element => {
                    element.style.display = "none";
                });
        }

        document.body.style.visibility = "visible";

        await fetchEmployees();

    } catch (error) {

        logout();
    }
}

initializeDashboard();

function logout() {
    sessionStorage.removeItem("token");
    window.location.replace("login.html");
}


