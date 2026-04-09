function showForm() {
  document.getElementById("complaintForm").classList.remove("hidden");
  document.getElementById("trackSection").classList.add("hidden");
}

function showTrack() {
  document.getElementById("trackSection").classList.remove("hidden");
  document.getElementById("complaintForm").classList.add("hidden");
}

function submitComplaint() {
  let mobile = document.getElementById("mobile").value;

  if (mobile === "") {
    alert("Enter Mobile Number");
    return;
  }

  localStorage.setItem(mobile, "Pending");

  alert("Complaint Submitted Successfully!");
}

function trackComplaint() {
  let id = document.getElementById("trackId").value;
  let status = localStorage.getItem(id);

  if (status) {
    document.getElementById("status").innerText = "Status: " + status;
  } else {
    document.getElementById("status").innerText = "No complaint found";
  }
}
