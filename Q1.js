function login(username, password) {
    let validUser = "sajal";
    let validPass = "2026";

    if (username === validUser && password === validPass) {
        return "Login Successful";
    } else {
        return "Invalid Username or Password";
    }
}

console.log(login("sajal", "2026"));