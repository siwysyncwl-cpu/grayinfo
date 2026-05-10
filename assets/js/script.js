console.log("Gray-Info loaded successfully");

function register() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("Uzupełnij nick i hasło.");
        return;
    }

    alert(`Konto ${username} zostało utworzone.`);
}
