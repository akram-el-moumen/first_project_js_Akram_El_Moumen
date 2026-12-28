//! ---------------------------The Bank----------------------------

const services = ["signup", "login", "change password", "exit"]

let users = []

class Account {
    constructor(fullName, age, email, password, confirmedPassword) {
        this.fullName = fullName
        this.age = age
        this.email = email
        this.password = password
        this.confirmedPassword = confirmedPassword
    }
}

// class Login {
//     constructor(email, password) {
//         this.email = email
//         this.password = password
//     }
// }

// class ChangePassword {
//     constructor(email, ChangedPassword) {
//         this.email = email
//         this.ChangedPassword = ChangedPassword
//     }
// }


let user1 = new Account("akram el moumen", 18, "akram@gmail.com", "Akram123", "Akram123")

users.push(user1)

let user2

let foundUser

let loginEmail

let loginPassword


// const singin = () => {}


// const login = () => {}


// const changePassword = () => {}


const checkName = (n) => {
    n = n.trim()
    n = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()

    while (n.length < 5) {
        alert("the name can't be shorter than 5 character")

        n = prompt("enter your full name")
    }

}

const checkAge = (a) => {


    while (a.includes(" ")) {

        alert("the age can't have spaces")
        a = prompt("enter your age")
    }

    while (isNaN(a)) {

        a = prompt("enter your age")
    }

    while (a == 0 || a.length >= 3) {

        alert("invalid age try again")
        a = prompt("enter your age")
    }
}

const checkEmail = (e) => {

    while (e.includes(" ")) {

        alert("the email can't have spaces")
        e = prompt("enter your age")
    }

    while (e == null) {

        e = prompt("enter your age")
    }

    while (e.length < 10) {

        alert("the email can't have lesser than 10 characters")
        e = prompt("enter your age")
    }

    while (!e.includes("@")) {

        alert("the email's form has to be like 'example@gmail.com'")
        e = prompt("enter your age")
    }

    e = e.toLowerCase().trim()
}

const checkPassword = (p) => {

    while (p.includes(" ")) {

        alert("the password can't have spaces")
        p = prompt("create your password")
    }

    while ((!p.includes(["@", "#", "-", "+", "*", "/"])).length === 1) {

        alert("the password must contain at least one special character")
        p = prompt("create your password")
    }

    while (p.length < 8) {

        alert("the password can't be shorter than 8 characters")
    }
}

const confirmPassword = (c, p) => {

    while (c != p) {

        alert("wrong password")
        c = prompt("confirm your password")
    }
}

const checkLogin = () => {
    if (loginEmail == null || loginPassword == null) {

        return null;
    } 

    foundUser = users.find((u) => u.email === loginEmail.trim().toLowerCase());
    while (!foundUser || foundUser.password !== loginPassword.trim()) {

        alert("invalid email or password");
        loginEmail = prompt("enter your email")
        loginPassword = prompt("enter your password")
        return null;
    }

    alert("logged in successfully");
    return foundUser;
};



alert("welcome to the bank")
console.log("------------------------welcome to the bank------------------------");

let userService = prompt("choose a service: signup, login or exit")

while (userService) {
    if (userService == services[3]) {

        alert("we hope that you liked our service")
    } else if (userService == null) {


    } else if (services.includes(userService.toLowerCase().trim())) {

        if (userService == services[0]) {


            let nom = prompt("enter your full name")
            checkName(nom)

            let age = prompt("enter your age")
            checkAge(age)

            let email = prompt("enter your email")
            checkEmail(email)

            let password = prompt("create a password")
            checkPassword(password)

            let confirmedPassword = prompt("confirm your password")
            confirmPassword(confirmedPassword, password)

            if (nom, age, email, password) {

                user2 = new Account(nom, age, email, password)
                users.push(user2)
            }

            alert("account has been created successfully. no go to log in")

            return;


        } else if (userService == services[1]) {


            loginEmail = prompt("enter your email")

            loginPassword = prompt("enter your password")

            checkLogin()
            

        } else if (userService == services[2]) {





        }


    } else {

        alert("we can't provide this service try again")
        userService = prompt("choose a service: signup, login or exit")
    }
}