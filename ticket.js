
const form = document.getElementById("ticketForm");
const avatarInput = document.getElementById("avatarInput");
const uploadBox = document.getElementById("uploadBox");
const uploadContent = document.getElementById("uploadContent");

const fileError = document.getElementById("fileError");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const githubError = document.getElementById("githubError");

let avatarData = "";

// رفع الصورة
uploadBox.addEventListener("click", () => avatarInput.click());
avatarInput.addEventListener("change", handleFile);

function handleFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  if (!["image/jpeg", "image/png"].includes(file.type)) {
    fileError.textContent = "Invalid file type. Please upload JPG or PNG.";
    return;
  }

  if (file.size > 500 * 1024) {
    fileError.textContent = "File too large. Please upload under 500KB.";
    return;
  }

  fileError.textContent = "";
  const reader = new FileReader();
  reader.onload = function (event) {
    avatarData = event.target.result;
    uploadContent.innerHTML = `<img src="${avatarData}" alt="avatar" style="width:80px; border-radius:50%;">`;
  };
  reader.readAsDataURL(file);
}

// التحقق من المدخلات
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const github = document.getElementById("github").value.trim();

  let valid = true;

  if (name === "") {
    nameError.textContent = "Please enter your full name.";
    valid = false;
  } else nameError.textContent = "";

  if (!email.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  } else emailError.textContent = "";

  if (github === "" || !github.startsWith("@")) {
    githubError.textContent = "GitHub username must start with '@'.";
    valid = false;
  } else githubError.textContent = "";

  if (!avatarData) {
    fileError.textContent = "Please upload your avatar.";
    valid = false;
  } else fileError.textContent = "";

  if (valid) {
    const userData = { name, email, github, avatarData };
    localStorage.setItem("ticketData", JSON.stringify(userData));
    window.location.href = "ticket.html";
  }
});







