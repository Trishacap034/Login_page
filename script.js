document.addEventListener("DOMContentLoaded", () => {
  const regForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  // ----- REGISTER -----
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("regUsername").value.trim();
      const password = document.getElementById("regPassword").value.trim();
      const msg = document.getElementById("registerMsg");

      if (!username || !password) {
        msg.textContent = "❌ Please enter both fields!";
        return;
      }

      if (localStorage.getItem(username)) {
        msg.textContent = "❌ User already exists!";
      } else {
        localStorage.setItem(username, password);
        msg.textContent = "✅ You are registered successfully!";
        setTimeout(() => {
          window.location.href = "index.html"; // go to login
        }, 1500); // 1.5 sec message display
      }
    });
  }

  // ----- LOGIN -----
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const msg = document.getElementById("loginError");

      const storedPassword = localStorage.getItem(username);

      if (!username || !password) {
        msg.textContent = "❌ Please enter both fields!";
      } else if (!storedPassword || storedPassword !== password) {
        msg.textContent = "❌ Invalid username or password!";
      } else {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", username);
        msg.textContent = "✅ You are logged in successfully!";
        setTimeout(() => {
          window.location.href = "main.html"; // go to main page
        }, 1500); // 1.5 sec message display
      }
    });
  }
});
