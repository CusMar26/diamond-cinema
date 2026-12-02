function mainValidation() {

    let fname = fnameValidate()
    let lname = lnameValidate()
    let dob = DoBValidate()
    let age = ageValidate()
    let username = usernameValidate()
    let password = passwordValidate()
    let confirmPassword = confirm_passwordValidate()
    let email = emailValidate()
    let confirmEmail = confirm_emailValidate()
    let phone = phoneValidate()
    let backupEmail = b_emailValidate()
    let backupPhone = b_phoneValidate()

    let mainError = document.getElementById("error_main")

    if (fname && lname && dob && age && username &&
        password && confirmPassword && email &&
        confirmEmail && phone && backupEmail && backupPhone){

        mainError.textContent = ""
        return true
    }

    else{
        mainError.textContent = "Ensure all details have been filled out correctly before submitting"
        return false
    }
}

const subscriptionForm = document.getElementById("subscription-form")
const subscriptionStatus = document.getElementById("subscription-status")

subscriptionForm.addEventListener("submit", function(event) {
    event.preventDefault()
    if (!mainValidation()) {
        subscriptionStatus.textContent = ""
        subscriptionForm.querySelector('[aria-invalid="true"]').focus()
        return
    }

    subscriptionStatus.textContent = "Demo subscription completed successfully. No account has been created, and your information has not been saved or submitted."
})

subscriptionForm.addEventListener("input", function() {
    subscriptionStatus.textContent = ""
})

// Enable submission only after the handler is ready.
document.getElementById("submit-button").disabled = false

function showFieldError(input, error, message) {
    error.textContent = message
    input.setAttribute("aria-invalid", message ? "true" : "false")
}

    /*Account Details Validations*/


    function fnameValidate() {
        let name = document.getElementById("fname")
        let error = document.getElementById("error_fname")

        if (name.value == "") { //checks if empty
            showFieldError(name, error, "First name is required.")
            return false

        }
        //Makes sure name does not include numbers
        else if (/[0-9]/.test(name.value)) { //checks if the name contains a number by going through each element in the String
            showFieldError(name, error, "Please enter a valid name.")
            return false
        }

        else {
            showFieldError(name, error, "")
            return true
        }

    }


    function lnameValidate() {
        let name = document.getElementById("lname")
        let error = document.getElementById("error_lname")

        if (name.value == "") {
            showFieldError(name, error, "Last name is required.")
            return false
        }

        else if (/[0-9]/.test(name.value)) {
            showFieldError(name, error, "Please enter a valid name.")
            return false
        }

        else {
            showFieldError(name, error, "")
            return true
        }

    }


    function DoBValidate() {
        let dob = document.getElementById("DoB")
        let error = document.getElementById("error_DoB")
        let birthDate = new Date(dob.value) //turns dob input by user into a date value that we can use. NOTE: ANYTHING FROM THE USER IS A STRING
        let today = new Date() // Takes current date and time

        if (dob.value == "" || birthDate >= today) { // validates that user cannot pick a date in the future or today
            showFieldError(dob, error, "Please enter a valid Date of Birth.")
            return false
        }
        else {
            showFieldError(dob, error, "")
            return true
        }
    }

    function ageValidate() {
        let age = document.getElementById("Age")
        let dob = document.getElementById("DoB")
        let error = document.getElementById("error_age")

        let today = new Date()
        let birthDate = new Date(dob.value)

        let calculatedAge = today.getFullYear() - birthDate.getFullYear()

        if (today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() == birthDate.getMonth() &&
                today.getDate() < birthDate.getDate())) // current month is birth month but birthday has still not yet reached
        {
            calculatedAge-- // subtract 1 from the initially calculated age
        } // checks whether the person has already celebrated their birthday this year. Subtracts 1 when user has not yet celebrated their birthday

        if (age.value == "" || Number(age.value) <= 0 || !Number.isInteger(Number(age.value))) { //".value" returns strings to javascript regardless of html type. Thus, "Number" was used to declare that user input as a number naturally.
            showFieldError(age, error, "Age must be greater than 0.")
            return false
        }
        else if (dob.value == "" || birthDate >= today) { //checks if user has inputted DoB before age and that birthdate inputted is not in the future
            showFieldError(age, error, "Please enter a valid Date of Birth first.")
            return false
        }
        else if (Number(age.value) != calculatedAge) { // Checks if calculated age does not equal user inputted age
            showFieldError(age, error, "Age does not match Date of Birth.")
            return false
        }
        else {
            showFieldError(age, error, "")
            return true
        }

    }


    function usernameValidate() {
        let name = document.getElementById("username")
        let error = document.getElementById("error_username")

        if (name.value == "" || !isNaN(name.value)) {
            showFieldError(name, error, "Please enter a valid username.")
            return false
        }

        else if (name.value.length < 5) {
            showFieldError(name, error, "Username must have atleast 5 characters.")
            return false
        }

        else {
            showFieldError(name, error, "")
            return true
        }

    }

    function passwordValidate() {
        let password = document.getElementById("password")
        let error = document.getElementById("error_password")

        if (password.value == "") { //Intentionally alows password to be anything even just numbers
            showFieldError(password, error, "Please enter a valid password.")
            return false
        }

        else if (password.value.length < 8) {
            showFieldError(password, error, "Password must have atleast 8 characters.")
            return false
        }

        else {
            showFieldError(password, error, "")
            return true
        }
    }

    function confirm_passwordValidate() {
        let password = document.getElementById("password")
        let confirm = document.getElementById("confirm-password")
        let error = document.getElementById("error_confirm-password")


        if (confirm.value != password.value) {
            showFieldError(confirm, error, "Passwords do not match!")
            return false
        }

        else if (confirm.value == "") {
            showFieldError(confirm, error, "Cannot be empty. Enter a password first to before confirming.")
            return false
        }

        else {
            showFieldError(confirm, error, "")
            return true
        }
    }


    function emailValidate() {
        let email = document.getElementById("email")
        let error = document.getElementById("error_email")

        if (email.validity.typeMismatch || email.value == "" || !email.value.includes('@') || !email.value.includes('.com') || email.value.length < 11) {
            showFieldError(email, error, "Please enter a valid email.")
            return false
        }

        else {
            showFieldError(email, error, "")
            return true
        }
    }

    function confirm_emailValidate() {
        let email = document.getElementById("email")
        let confirm = document.getElementById("confirm-email")
        let error = document.getElementById("error_confirm-email")


        if (confirm.value != email.value) {
            showFieldError(confirm, error, "Emails do not match!")
            return false
        }

        else if (confirm.value == "") { // ensures that confirm cannot be empty. Additionally, it stops emails to match when main email is empty
            showFieldError(confirm, error, "Cannot be empty. Enter an email first before entering.")
            return false
        }

        else {
            showFieldError(confirm, error, "")
            return true
        }
    }

    function phoneValidate() { //substring(4) makes program read from the 4th id onwards 
        let phone = document.getElementById("phone")
        let error = document.getElementById("error_phone")

        let number = phone.value.replace(' ','') // allows input to accept whether user input has space or not after +974

        if (isNaN(number.substring(4)) || !number.startsWith('+974') || number.length != 12) { //Currently accepts only Qatar phone numbers
            showFieldError(phone, error, "Please enter a valid phone number.")
            return false
        }
        else {
            showFieldError(phone, error, "")
            return true
        }
    }

    function b_emailValidate() {
        let email = document.getElementById("b-email")
        let error = document.getElementById("error_b-email")

        if (email.validity.typeMismatch) {
            showFieldError(email, error, "Please enter a valid email.")
            return false
        }

        showFieldError(email, error, "")
        return true
    }

    function b_phoneValidate() {
        let phone = document.getElementById("b-phone")
        let error = document.getElementById("error_b-phone")
        let number = phone.value.trim()

        if (number !== "" && number !== "+974" && !/^\+974 ?[0-9]{8}$/.test(number)) {
            showFieldError(phone, error, "Please enter a valid phone number.")
            return false
        }

        showFieldError(phone, error, "")
        return true
    }
