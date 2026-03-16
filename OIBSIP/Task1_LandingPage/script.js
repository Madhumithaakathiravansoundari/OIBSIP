document.getElementById("orderBtn").addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});


const offers = [
  "Happy Hour: 20% off from 4–6 PM!",
  "Buy 1 Get 1 Free Waffle on Mondays!",
  "Weekend Special: Free Croissant with Cappuccino!"
];
let index = 0;

setInterval(() => {
  index = (index + 1) % offers.length;
  document.getElementById("offerBox").textContent = offers[index];
}, 4000);


document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for contacting Brew-tiful Haven! We'll get back to you soon.");
});