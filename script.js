// Changing background images
const images = [
  "https://picsum.photos/1920/1080?1",
  "https://picsum.photos/1920/1080?2",
  "https://picsum.photos/1920/1080?3"
];
let i = 0;
function changeBG() {
  document.body.style.backgroundImage = `url(${images[i]})`;
  i = (i + 1) % images.length;
}
setInterval(changeBG, 12000);
changeBG();

// Simple login (fake, free)
function login() {
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  if(username === "admin" && password === "1234") {
    alert("Login success!");
    document.getElementById("chat").style.display = "block";
  } else {
    alert("Wrong login!");
  }
}

// Fake AI chat (free)
function sendMsg() {
  const msg = document.getElementById("msg").value;
  document.getElementById("reply").innerText = "AI: " + msg;
}