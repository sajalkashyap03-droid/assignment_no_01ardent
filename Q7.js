function registerUser(name, email) {
    let user = {
        name: name,
        email: email
    };

    return user;
}

console.log(registerUser("sajal", "sajal@gmail.com"));