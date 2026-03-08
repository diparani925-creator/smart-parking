// LOGIN FUNCTION
function login(){

let role = document.getElementById("role").value;
let vehicleField = document.getElementById("vehicle");
let vehicle = vehicleField ? vehicleField.value : "";

// vehicle required only for customer
if(role === "customer" && vehicle == ""){
alert("Please enter vehicle number");
return;
}

// SHOW/HIDE VEHICLE FIELD
function toggleAdminOptions(){

let role = document.getElementById("role").value;

let adminDiv = document.getElementById("adminOptions");
let vehicleField = document.getElementById("vehicle");

if(role === "admin"){

adminDiv.style.display = "block";
vehicleField.style.display = "none";

}else{

adminDiv.style.display = "none";
vehicleField.style.display = "block";

}

}

// save vehicle only for customer
if(role === "customer"){
localStorage.setItem("vehicleNumber", vehicle);
}

if(role=="admin"){
window.location="admin.html";
}
else{
window.location="customer.html";
}

}

// LOGOUT FUNCTION
function logout(){
window.location="index.html";
}


// FORGOT PASSWORD
function forgotPassword(){

let email = prompt("Enter your registered email:");

if(email){
alert("Password reset link will be sent to " + email);
}

}


// CREATE CUSTOMER SLOTS
if(document.getElementById("slots")){

let slotsDiv=document.getElementById("slots");

// get saved bookings
let bookings = JSON.parse(localStorage.getItem("slotBookings")) || {};

for(let i=1;i<=100;i++){

let slot=document.createElement("div");
slot.classList.add("slot");
slot.innerText=i;

// show already booked slots
if(bookings[i]){
slot.classList.add("booked");
}

slotsDiv.appendChild(slot);

}

}

// CREATE CUSTOMER SLOTS (DYNAMIC)
function createCustomerSlots(){

let count = document.getElementById("slotCount").value;

if(count == "" || count <= 0){
alert("Enter valid number of slots");
return;
}

let slotsDiv = document.getElementById("slots");
slotsDiv.innerHTML = "";

let bookings = JSON.parse(localStorage.getItem("slotBookings")) || {};

for(let i=1;i<=count;i++){

let slot=document.createElement("div");
slot.classList.add("slot");
slot.innerText=i;

// show already booked slots
if(bookings[i]){
slot.classList.add("booked");
}

slotsDiv.appendChild(slot);

}

// save total slots
localStorage.setItem("totalSlots", count);

}
// CUSTOMER BOOK SLOT WITH TIME
function bookSlot(){

let slotNum = document.getElementById("slotNumber").value;
let parkingTime = document.getElementById("parkingTime").value;
let vehicle = localStorage.getItem("vehicleNumber");

let bookings = JSON.parse(localStorage.getItem("slotBookings")) || {};

if(slotNum=="" || parkingTime==""){
alert("Enter slot number and parking time");
return;
}

// check if vehicle already booked
let vehicleBookedSlot = Object.keys(bookings).find(
key => bookings[key].vehicle === vehicle
);

if(vehicleBookedSlot){
alert("This vehicle already booked Slot " + vehicleBookedSlot);
return;
}

// check if slot already reserved
if(bookings[slotNum]){
alert("Slot already reserved");
return;
}

// get current time
let startTime = new Date().toLocaleTimeString();

// save booking
bookings[slotNum] = {
vehicle: vehicle,
time: parkingTime,
start: startTime
};

localStorage.setItem("slotBookings", JSON.stringify(bookings));

let slots = document.querySelectorAll(".slot");

slots.forEach(slot=>{

if(slot.innerText == slotNum){
slot.classList.add("booked");
slot.innerText = slotNum + " 🚗";
}

});

alert("Slot "+slotNum+" reserved for "+parkingTime+" hours");

}



// ADMIN VIEW
if(document.getElementById("adminSlots")){

let adminDiv=document.getElementById("adminSlots");

let bookings = JSON.parse(localStorage.getItem("slotBookings")) || {};

let totalSlots = localStorage.getItem("totalSlots") || 100;

for(let i=1;i<=totalSlots;i++){

let slot=document.createElement("div");
slot.classList.add("slot");
slot.innerText=i;

// show booked slots
if(bookings[i]){
slot.classList.add("booked");
}

slot.onclick=function(){

if(slot.classList.contains("booked")){
slot.classList.remove("booked");
delete bookings[i];
alert("Slot "+i+" Vacant");
}
else{
slot.classList.add("booked");
bookings[i] = "Admin";
alert("Slot "+i+" Reserved");
}

localStorage.setItem("slotBookings", JSON.stringify(bookings));

}

adminDiv.appendChild(slot);

}

}


// RESET ALL SLOTS (ADMIN)
function resetSlots(){

localStorage.removeItem("slotBookings");

let slots = document.querySelectorAll(".slot");

slots.forEach(slot=>{

slot.classList.remove("booked");
slot.style.border="";
slot.innerText = slot.innerText;

});

alert("All parking slots cleared");

}


// ADMIN CREATE CUSTOM NUMBER OF SLOTS
function createAdminSlots(){

let count = document.getElementById("slotCount").value;

let adminDiv = document.getElementById("adminSlots");

adminDiv.innerHTML = "";

let reserved = 0;

for(let i=1;i<=count;i++){

let slot=document.createElement("div");
slot.classList.add("slot");
slot.innerText=i;

slot.onclick=function(){

if(slot.classList.contains("booked")){
slot.classList.remove("booked");
reserved--;
}
else{
slot.classList.add("booked");
reserved++;
}

updateStats(count,reserved);

}

adminDiv.appendChild(slot);

}

updateStats(count,reserved);

}


// UPDATE ADMIN STATISTICS
function updateStats(total,reserved){

document.getElementById("totalSlots").innerText = total;
document.getElementById("reservedSlots").innerText = reserved;
document.getElementById("availableSlots").innerText = total - reserved;

}