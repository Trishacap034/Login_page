// Get today's date
const today = new Date().toISOString().split('T')[0];
document.getElementById('date').innerText = "Today's date: " + today;

// Save expense
function save() {
  const amtInput = document.getElementById('amount');
  const amt = parseFloat(amtInput.value);

  if (isNaN(amt) || amt <= 0) {
    alert("Enter a valid amount");
    return;
  }

  // Load existing data
  let data = JSON.parse(localStorage.getItem('expenses') || '[]');

  // Add new entry (unique ID)
  data.push({ id: Date.now(), date: today, amount: amt });

  // Save back
  localStorage.setItem('expenses', JSON.stringify(data));

  // Clear input
  amtInput.value = "";

  // Update display
  displayData(data);
}

// Display data, calculate average, show unusual spending
function displayData(data) {
  const tbody = document.querySelector("#expensesTable tbody");
  tbody.innerHTML = "";

  let total = 0;
  data.forEach(e => total += e.amount);
  const avg = data.length ? total / data.length : 0;

  // Total for today
  const todayTotal = data.filter(e => e.date === today).reduce((sum, e) => sum + e.amount, 0);

  // Message
  let msg = `Average: $${avg.toFixed(2)} | Today: $${todayTotal.toFixed(2)}`;
  if (todayTotal > 2 * avg && todayTotal > 0) {
    msg += " | ⚠️ Unusual spending detected today!";
    document.getElementById("output").classList.add("unusual");
  } else {
    document.getElementById("output").classList.remove("unusual");
  }
  document.getElementById("output").innerText = msg;

  // Show all entries
  data.forEach(record => {
    const row = document.createElement("tr");
    if (record.date === today && todayTotal > 2 * avg) row.classList.add("unusual");

    const dateCell = document.createElement("td");
    dateCell.textContent = record.date;
    const amtCell = document.createElement("td");
    amtCell.textContent = "$" + record.amount.toFixed(2);

    row.appendChild(dateCell);
    row.appendChild(amtCell);
    tbody.appendChild(row);
  });
}

// Load on page load
window.onload = () => {
  const data = JSON.parse(localStorage.getItem('expenses') || '[]');
  displayData(data);
}

// Reset data
function resetData() {
  localStorage.clear();
  document.getElementById("output").innerText = "All data cleared.";
  document.querySelector("#expensesTable tbody").innerHTML = "";
}
