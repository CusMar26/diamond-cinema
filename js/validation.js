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

        mainError.innerHTML = ""
        return true
    }

    else{
        mainError.innerHTML = "<p>Ensure all details have been filled out correctly before submitting</p>"
        mainError.style.color = "red"
        return false
    }
    }



    /*Account Details Validations*/


    function fnameValidate() {
        let name = document.getElementById("fname")
        let error = document.getElementById("error_fname")

        if (name.value == "") { //checks if empty
            name.style.border = "1px solid red"
            error.innerHTML = "<p>First name is required.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false

        }
        //Makes sure name does not include numbers
        else if (/[0-9]/.test(name.value)) { //checks if the name contains a number by going through each element in the String
            name.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid name.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            name.style.border = ""
            error.innerHTML = ""
            return true
        }

    }


    function lnameValidate() {
        let name = document.getElementById("lname")
        let error = document.getElementById("error_lname")

        if (name.value == "") {
            name.style.border = "1px solid red"
            error.innerHTML = "<p>Last name is required.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else if (/[0-9]/.test(name.value)) {
            name.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid name.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            name.style.border = ""
            error.innerHTML = ""
            return true
        }

    }


    function DoBValidate() {
        let dob = document.getElementById("DoB")
        let error = document.getElementById("error_DoB")
        let birthDate = new Date(dob.value) //turns dob input by user into a date value that we can use. NOTE: ANYTHING FROM THE USER IS A STRING
        let today = new Date() // Takes current date and time

        if (dob.value == "" || birthDate >= today) { // validates that user cannot pick a date in the future or today
            dob.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid Date of Birth.</p>"
            error.style.color = "red"
            return false
        }
        else {
            dob.style.border = ""
            error.innerHTML = ""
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
            age.style.border = "1px solid red"              //.isInteger verifies that entered age is valid via 18.5 is rejected with 18 is accepted
            error.innerHTML = "<p>Age must be greater than 0.</p>"
            error.style.color = "red"
            return false
        }
        else if (dob.value == "" || birthDate >= today) { //checks if user has inputted DoB before age and that birthdate inputted is not in the future
            age.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid Date of Birth first.</p>"
            error.style.color = "red"
            return false
        }
        else if (Number(age.value) != calculatedAge) { // Checks if calculated age does not equal user inputted age
            age.style.border = "1px solid red"
            error.innerHTML = "<p>Age does not match Date of Birth.</p>"
            error.style.color = "red"
            return false
        }
        else {
            age.style.border = ""
            error.innerHTML = ""
            return true
        }

    }


    function usernameValidate() {
        let name = document.getElementById("username")
        let error = document.getElementById("error_username")

        if (name.value == "" || !isNaN(name.value)) {
            name.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid username.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else if (name.value.length < 5) {
            name.style.border = "1px solid red"
            error.innerHTML = "<p>Username must have atleast 5 characters.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            name.style.border = ""
            error.innerHTML = ""
            return true
        }

    }

    function passwordValidate() {
        let password = document.getElementById("password")
        let error = document.getElementById("error_password")

        if (password.value == "") { //Intentionally alows password to be anything even just numbers
            password.style.border = "1px solid red"
            error.innerHTML = "<p>Please enter a valid password.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else if (password.value.length < 8) {
            password.style.border = "1px solid red"
            error.innerHTML = "<p>Password must have atleast 8 characters.</p>"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            password.style.border = ""
            error.innerHTML = ""
            return true
        }
    }

    function confirm_passwordValidate() {
        let password = document.getElementById("password")
        let confirm = document.getElementById("confirm-password")
        let error = document.getElementById("error_confirm-password")


        if (confirm.value != password.value) {
            error.innerHTML = "<p>Passwords do not match!</p>"
            password.style.border = "1px solid red"
            confirm.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else if (confirm.value == "") {
            error.innerHTML = "<p>Cannot be empty. Enter a password first to before confirming.</p>"
            confirm.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            error.innerHTML = ""
            password.style.border = ""
            confirm.style.border = ""
            return true
        }
    }


    function emailValidate() {
        let email = document.getElementById("email")
        let error = document.getElementById("error_email")

        if (email.value == "" || !email.value.includes('@') || !email.value.includes('.com') || email.value.length < 11) { //validates that the input has @ and .com and 
            error.innerHTML = "<p>Please enter a valid email.</p>"
            email.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            error.innerHTML = ""
            email.style.border = ""
            return true
        }
    }

    function confirm_emailValidate() {
        let email = document.getElementById("email")
        let confirm = document.getElementById("confirm-email")
        let error = document.getElementById("error_confirm-email")


        if (confirm.value != email.value) {
            error.innerHTML = "<p>Emails do not match!</p>"
            email.style.border = "1px solid red"
            confirm.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else if (confirm.value == "") { // ensures that confirm cannot be empty. Additionally, it stops emails to match when main email is empty
            error.innerHTML = "<p>Cannot be empty. Enter an email first before entering.</p>"
            confirm.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }

        else {
            error.innerHTML = ""
            email.style.border = ""
            confirm.style.border = ""
            return true
        }
    }

    function phoneValidate() { //substring(4) makes program read from the 4th id onwards 
        let phone = document.getElementById("phone")
        let error = document.getElementById("error_phone")

        let number = phone.value.replace(' ','') // allows input to accept whether user input has space or not after +974

        if (isNaN(number.substring(4)) || !number.startsWith('+974') || number.length != 12) { //Currently accepts only Qatar phone numbers
            error.innerHTML = "<p>Please enter a valid phone number.</p>"
            phone.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }
        else {
            error.innerHTML = ""
            phone.style.border = ""
            return true
        }
    }

    function checkboxValidate() {
        let checkbox = document.getElementById("check")
        let notification = document.getElementById("notificationValue")

        if (checkbox.checked) {
            notification.value = "Yes"
        }
        else {
            notification.value = "No"
        }
    }


    /* FOR BACKUP OPTIONALS VALIDATION  
     Validation here changes. If user doesnt enter an email or a phone number
     no error will pop. However, if they do enter, it still checks if their entered value is valid.
    */

    function b_emailValidate() {
        let email = document.getElementById("b-email")
        let error = document.getElementById("error_b-email")

        if (email.value == "") {
            error.innerHTML = ""
            email.style.border = ""
            return true
        }
        else if (email.value.includes('@') || !email.value.includes('.com') || email.value.length < 11) { //validates that the input has @ and .com and 
            error.innerHTML = "<p>Please enter a valid email.</p>"
            email.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }
    }


    function b_phoneValidate() {
        let phone = document.getElementById("b-phone")
        let error = document.getElementById("error_b-phone")

        let number = phone.value.replace(' ','') // allows input to accept whether user input has space or not after +974

        if (phone.value.length == 4) {
            error.innerHTML = ""
            phone.style.border = ""
            return true
        }
        else if (isNaN(number.substring(4)) || !number.startsWith('+974') || number.length != 12) { //Currently accepts only Qatar phone numbers
            error.innerHTML = "<p>Please enter a valid phone number.</p>"
            phone.style.border = "1px solid red"
            error.style.color = "red"
            error.style.fontSize = "15px"
            return false
        }
    }