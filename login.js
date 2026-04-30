function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Default Login
    let correctUsername = "admin";
    let correctPassword = "1234";

    if (username === correctUsername &&
        password === correctPassword) {

        // Save Login
        localStorage.setItem("loggedIn", "true");

        // Redirect
        window.location.href = "index.html";

    } else {

        document.getElementById("error").innerHTML =
            "Invalid Username or Password";

    }
}