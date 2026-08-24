let overlay = document.querySelector(".overlay")
let button = document.querySelector("button.button")
let submit = document.querySelector("#submit")
let Name = document.querySelector("#form-name")
let Lastname = document.querySelector("#form-lastname")
let Tel = document.querySelector("#form-tel")
let Email = document.querySelector("#form-email")
let Check = document.querySelector("#form-check")

button.addEventListener("click", function () {
    overlay.classList.remove("hidden")
})

submit.addEventListener("click", function (event) {
    event.preventDefault()
    let info = {
        name: Name.value,
        lastname: Lastname.value,
        tel: Tel.value,
        email: Email.value,
        check: Check.checked,
    }
    console.log(info)
    overlay.classList.add("hidden")
})
