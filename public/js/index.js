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



let user1 = new Account("akram el moumen", 18, "akram@gmail.com", "Akram123", "Akram123")

users.push(user1)

let user2

let foundUser

let loginEmail

let loginPassword




const checkName = (n) => {
    if (n == null) return null
    n = n.trim()

    while (n.length < 5 || !/^[A-Za-z ]+$/.test(n)) {

        alert("invalid name")
        n = prompt("enter your full name")
        if (n == null) return null
        n = n.trim()

    }

    n = n
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ")

    return n
}

const checkAge = (a) => {

    if (a == null) return null

    while (a.includes(" ") || isNaN(a) || a.trim() === "" || Number(a) === 0 || a.trim().length >= 3) {

        alert("invalid age try again")

        a = prompt("enter your age")

        if (a == null) return null
        
    }

    return a.trim()
}

const checkEmail = (e) => {

    if (e == null) return null
    e = e.toLowerCase().trim()

    while (
        e.includes(" ") ||
        e.length < 10 ||
        e.indexOf("@") === -1 ||
        e.indexOf("@") !== e.lastIndexOf("@") ||
        users.some((u) => u.email === e)
) {
        alert("invalid or already used email")
        e = prompt("enter your email")
        if (e == null) return null
        e = e.toLowerCase().trim()
    }

    return e
}

const checkPassword = (p) => {
    if (p == null) return null
    const specials = ["@", "#", "-", "+", "*", "/"]

    while (p.includes(" ") || p.length < 7 || !specials.some((ch) => p.includes(ch))) {

        alert("invalid password")
        p = prompt("create your password")
        if (p == null) return null

    }

    return p
}

const confirmPassword = (c, p) => {
    if (c == null) return null

    while (c != p) {
        alert("wrong password")
        c = prompt("confirm your password")
        if (c == null) return null
    }

    return c
}

const checkLogin = () => {
    if (loginEmail == null || loginPassword == null) {
        return null
    }

    let cleanEmail = loginEmail.trim().toLowerCase()
    let cleanPassword = loginPassword.trim()
    foundUser = users.find((u) => u.email === cleanEmail)

    while (!foundUser || foundUser.password !== cleanPassword) {
        alert("invalid email or password")
        loginEmail = prompt("enter your email")
        loginPassword = prompt("enter your password")
        if (loginEmail == null || loginPassword == null) {
            return null
        }
        cleanEmail = loginEmail.trim().toLowerCase()
        cleanPassword = loginPassword.trim()
        foundUser = users.find((u) => u.email === cleanEmail)
    }

    alert("logged in successfully")
    return foundUser
}



alert("welcome to the bank")
console.log("------------------------welcome to the bank------------------------");

let userService = prompt("choose a service: signup, login or exit")

while (userService !== null) {

    let cleanService = userService.toLowerCase().trim()

    if (cleanService == services[3]) {
        alert("we hope that you liked our service")
        break
        
    } else if (services.includes(cleanService)) {

        if (cleanService == services[0]) {

            let nom = checkName(prompt("enter your full name"))
            if (nom == null) { userService = prompt("choose a service: signup, login or exit"); continue }

            let age = checkAge(prompt("enter your age"))
            if (age == null) { userService = prompt("choose a service: signup, login or exit"); continue }

            let email = checkEmail(prompt("enter your email"))
            if (email == null) { userService = prompt("choose a service: signup, login or exit"); continue }

            let password = checkPassword(prompt("create a password"))
            if (password == null) { userService = prompt("choose a service: signup, login or exit"); continue }

            let confirmedPassword = confirmPassword(prompt("confirm your password"), password)
            if (confirmedPassword == null) { userService = prompt("choose a service: signup, login or exit"); continue }

            user2 = new Account(nom, age, email, password, confirmedPassword)
            users.push(user2)

            alert("account has been created successfully. now go to log in")

        } else if (cleanService == services[1]) {

            loginEmail = prompt("enter your email")
            loginPassword = prompt("enter your password")

            foundUser = checkLogin()

        } else if (cleanService == services[2]) {

        }

    } else {
        alert("we can't provide this service try again")
    }

    userService = prompt("choose a service: signup, login or exit")
}