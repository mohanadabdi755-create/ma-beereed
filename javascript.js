const adminUser = "admin";
const adminPass = "admin2025";

// Halkan xogta ka soo qaado localStorage
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

const weekDays = ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"];
const times = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"];

let selectedDay = "";
let selectedTime = "";

// Check login state on load
window.onload = function(){
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if(isLoggedIn === "true"){
    loginPage.style.display = "none";
    app.style.display = "block";
    renderClients();
  } else {
    loginPage.style.display = "block";
    app.style.display = "none";
  }
  loadDays();
}

// Toggle password
function togglePassword(){
  password.type = password.type === "password" ? "text" : "password";
}

// Login
function login(){
  if(username.value === adminUser && password.value === adminPass){
    loginPage.style.display = "none";
    app.style.display = "block";
    localStorage.setItem("isLoggedIn","true"); // save login state
    renderClients();
  } else {
    loginMsg.innerText = "Login khaldan";
  }
}

// Logout
function logout(){ 
  localStorage.removeItem("isLoggedIn"); // clear login state
  location.reload(); 
}

// Show page
function showPage(p){
  document.querySelectorAll(".page").forEach(x => x.classList.remove("active"));
  document.getElementById(p).classList.add("active");
  if(p === "clients") renderClients();
}

// Load days
function loadDays(){
  days.innerHTML = "";
  weekDays.forEach(d => {
    const div = document.createElement("div");
    div.className = "day";
    div.innerText = d;
    div.onclick = () => {
      document.querySelectorAll(".day").forEach(x => x.classList.remove("active"));
      div.classList.add("active");
      selectedDay = d;
      showTimes();
    };
    days.appendChild(div);
  });
}

// Show times
function showTimes(){
  timeSlots.innerHTML = "";
  times.forEach(t => {
    const taken = bookings.find(b => b.day === selectedDay && b.time === t);
    const div = document.createElement("div");
    div.className = "slot " + (taken ? "booked" : "free");
    div.innerText = t;
    if(!taken){
      div.onclick = () => {
        document.querySelectorAll(".slot").forEach(s => s.classList.remove("active"));
        div.classList.add("active");
        selectedTime = t;
      };
    }
    timeSlots.appendChild(div);
  });
}

// Add booking
function addBooking(){
  if(!client.value || !phone.value || !price.value){
    alert("Fadlan buuxi magaca, phone iyo price");
    return;
  }
  if(!selectedDay || !selectedTime){
    alert("Dooro maalin iyo waqti");
    return;
  }

  bookings.push({
    client: client.value,
    phone: phone.value,
    day: selectedDay,
    time: selectedTime,
    price: price.value
  });
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Clear inputs and selections
  client.value = "";
  phone.value = "";
  price.value = "";
  selectedDay = "";
  selectedTime = "";
  document.querySelectorAll(".day").forEach(d => d.classList.remove("active"));
  document.querySelectorAll(".slot").forEach(s => s.classList.remove("active"));

  alert("Booking Saved");
  renderClients();
}

// Render clients
function renderClients(){
  clientsList.innerHTML = "";
  bookings.forEach((b,i) => {
    clientsList.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${b.client}</td>
        <td>${b.phone}</td>
        <td>${b.day}</td>
        <td>${b.time}</td>
        <td>$${b.price}</td>
      </tr>`;
  });
}
