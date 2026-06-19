// Load saved data
let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

// Show on load
displayComplaints();


// ➕ Add Complaint
function addComplaint() {
  let name = document.getElementById("name").value;
  let complaintText = document.getElementById("complaint").value;

  if (name === "" || complaintText === "") {
    alert("Please fill all fields");
    return;
  }

  let newComplaint = {
    id: Date.now(),
    name: name,
    complaint: complaintText,
    status: "Pending",
    history: ["Complaint Registered"]
  };

  complaints.push(newComplaint);

  saveData();
  displayComplaints();

  // clear fields
  document.getElementById("name").value = "";
  document.getElementById("complaint").value = "";
}


// 📦 Display Complaints
function displayComplaints() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  complaints.forEach((c, index) => {
    let item = document.createElement("div");
    item.className = "card";

    item.innerHTML = `
      <b>ID:</b> ${c.id}<br>
      <b>Name:</b> ${c.name}<br>
      <b>Complaint:</b> ${c.complaint}<br>
      <b>Status:</b> 
      <span class="status ${c.status === "Resolved" ? "resolved" : "pending"}">
        ${c.status}
      </span><br><br>

      <button onclick="updateStatus(${index})">Resolve</button>
      <button onclick="deleteComplaint(${index})">Delete</button>
      <button onclick="showHistory(${index})">History</button>
    `;

    list.appendChild(item);
  });
}


// 🔄 Update Status
function updateStatus(index) {
  if (complaints[index].status === "Resolved") {
    alert("Already resolved");
    return;
  }

  complaints[index].status = "Resolved";
  complaints[index].history.push("Marked as Resolved");

  saveData();
  displayComplaints();
}


// ❌ Delete Complaint
function deleteComplaint(index) {
  if (confirm("Delete this complaint?")) {
    complaints.splice(index, 1);
    saveData();
    displayComplaints();
  }
}


// 📜 Show History
function showHistory(index) {
  let historyText = complaints[index].history.join("\n");
  alert("History:\n\n" + historyText);
}


// 💾 Save Data
function saveData() {
  localStorage.setItem("complaints", JSON.stringify(complaints));
}