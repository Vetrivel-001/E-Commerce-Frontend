// ============================================================
// VR-TECH - My Account Page Logic
// ============================================================

(function () {
    const prompt = document.getElementById("account-login-prompt");
    const layout = document.getElementById("account-layout");

    const user = getCurrentUserData();

    if (!user) {
        layout.style.display = "none";
        prompt.style.display = "block";
        return;
    }

    layout.style.display = "flex";
    prompt.style.display = "none";

    function setFieldError(inputId, message) {
        const input = document.getElementById(inputId);
        if (!input) return;
        const field = input.closest(".field");
        const error = field.querySelector(".field-error");
        if (message) {
            field.classList.add("invalid");
            if (error) error.textContent = message;
        } else {
            field.classList.remove("invalid");
            if (error) error.textContent = "";
        }
    }

    function renderProfile() {
        const current = getCurrentUserData();
        if (!current) return;

        document.getElementById("account-greeting").textContent =
            "Welcome, " + (current.name || "friend") + "!";
        document.getElementById("pf-name").textContent = current.name || "-";
        document.getElementById("pf-email").textContent = current.email || "-";
        document.getElementById("pf-phone").textContent = current.phone || "-";
        document.getElementById("pf-since").textContent =
            current.createdAt ? new Date(current.createdAt).toLocaleDateString("en-IN") : "Member";
    }

    renderProfile();

    const editName = document.getElementById("edit-name");
    const editPhone = document.getElementById("edit-phone");
    const editEmail = document.getElementById("edit-email");
    const editPassword = document.getElementById("edit-password");

    if (user.name) editName.value = user.name;
    if (user.phone) editPhone.value = user.phone;
    if (user.email) editEmail.value = user.email;

    const profileForm = document.getElementById("profile-form");
    if (profileForm) {
        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = editName.value.trim();
            const phone = editPhone.value.trim();
            const email = editEmail.value.trim().toLowerCase();
            const password = editPassword.value;

            let ok = true;
            if (name.length < 3) {
                setFieldError("edit-name", "Please enter your full name.");
                ok = false;
            } else {
                setFieldError("edit-name", "");
            }

            if (!/^[6-9]\d{9}$/.test(phone)) {
                setFieldError("edit-phone", "Enter a valid 10-digit mobile number.");
                ok = false;
            } else {
                setFieldError("edit-phone", "");
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setFieldError("edit-email", "Enter a valid email address.");
                ok = false;
            } else {
                setFieldError("edit-email", "");
            }

            if (password && password.length < 6) {
                setFieldError("edit-password", "Password must be at least 6 characters.");
                ok = false;
            } else {
                setFieldError("edit-password", "");
            }

            if (!ok) return;

            const users = getUsers();
            const index = users.findIndex(function (u) { return u.email === user.email; });
            if (index !== -1) {
                users[index].name = name;
                users[index].phone = phone;
                users[index].email = email;
                if (password) users[index].password = password;
                saveUsers(users);

                if (email !== user.email) setCurrentUser(email);

                renderProfile();
                updateAccountLabel();
                editPassword.value = "";
                showToast("Profile updated successfully!");
            } else {
                showToast("Account not found", "error");
            }
        });
    }

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            clearCurrentUser();
            showToast("Logged out successfully", "info");
            setTimeout(function () { location.href = "login.html"; }, 700);
        });
    }
})();
