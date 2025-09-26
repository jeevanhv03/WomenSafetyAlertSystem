// Basic frontend JS for login/register/contacts forms

document.addEventListener("DOMContentLoaded", function() {
    // Register
    const regForm = document.getElementById("registerForm");
    if (regForm) {
        regForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            const data = {
                name: regForm.name.value,
                email: regForm.email.value,
                password: regForm.password.value,
                contacts: [
                    regForm.contact1.value,
                    regForm.contact2.value,
                    regForm.contact3.value
                ].filter(Boolean)
            };
            // Call backend API (adjust path if needed)
            let res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    password: data.password
                })
            });
            if (res.ok) {
                alert("Registration successful! Please login.");
                window.location.href = "login.html";
            } else {
                alert("Registration failed.");
            }
        });
    }

    // Login
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            let res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: loginForm.email.value,
                    password: loginForm.password.value
                })
            });
            if (res.ok) {
                // Ideally, save token/session (for demo, just store email)
                localStorage.setItem("userEmail", loginForm.email.value);
                window.location.href = "dashboard.html";
            } else {
                alert("Login failed. Check your credentials!");
            }
        });
    }

    // Contacts update (stub, should be implemented with backend)
    const contactsForm = document.getElementById("contactsForm");
    if (contactsForm) {
        contactsForm.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Contacts updated (demo only).");
        });
    }

    // Logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function(e) {
            localStorage.removeItem("userEmail");
        });
    }
});