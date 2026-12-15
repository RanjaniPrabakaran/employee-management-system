
const AUTH_URL = "/api/auth";

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

function showAuthMessage(message, type) {

    const messageBox = document.getElementById("authMessage");

    messageBox.className = `alert alert-${type}`;
    messageBox.textContent = message;
}

// Login

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const button = loginForm.querySelector("button");
        button.disabled = true;

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch(`${AUTH_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            sessionStorage.setItem("token", result.token);

            window.location.replace("index.html");

        } catch (error) {

            showAuthMessage(error.message, "danger");

        } finally {

            button.disabled = false;
        }
    });
}

// Registration

if (registerForm) {

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const button = registerForm.querySelector("button");
        button.disabled = true;

        const userData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        try {

            const response = await fetch(`${AUTH_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            showAuthMessage(
                "Registration successful. Redirecting to login...",
                "success"
            );

            setTimeout(() => {
                window.location.replace("login.html");
            }, 1000);

        } catch (error) {

            showAuthMessage(error.message, "danger");

        } finally {

            button.disabled = false;
        }
    });
}
