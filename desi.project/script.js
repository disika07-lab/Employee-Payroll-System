let employees = JSON.parse(localStorage.getItem("employees")) || [];

function addEmployee() {
  let name = document.getElementById("name").value;
  let days = document.getElementById("days").value;
  let rate = document.getElementById("rate").value;

  if (!name || !days || !rate) {
    alert("Fill all fields!");
    return;
  }

  let total = days * rate;

  let emp = {
    name: name,
    days: days,
    rate: rate,
    total: total
  };

  employees.push(emp);
  localStorage.setItem("employees", JSON.stringify(employees));

  displayEmployees();
  clearFields();
}

function displayEmployees() {
  let table = document.getElementById("employeeTable");
  table.innerHTML = "";

  employees.forEach((emp, index) => {
    let row = `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.days}</td>
        <td>${emp.rate}</td>
        <td>${emp.total}</td>
        <td>
          <button class="delete-btn" onclick="deleteEmployee(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  displayEmployees();
}

function clearFields() {
  document.getElementById("name").value = "";
  document.getElementById("days").value = "";
  document.getElementById("rate").value = "";
}

displayEmployees();