
/* 1) Retrieve Booking Information */

const storedBooking = sessionStorage.getItem("bookingData");

let bookingData = null;

// Converts the stored JSON string into a JavaScript object.
try {
    if (storedBooking) {
        bookingData = JSON.parse(storedBooking);
    }
} catch (error) {
    console.log("Unable to read booking information:", error);
}


/* 2) Format Movie Showtime */

function formatTime(time24) {

    const parts = time24.split(":");

    const hour = parseInt(parts[0]);
    const minutes = parts[1];

    let formattedHour = hour;
    let period = "AM";

    if (hour === 0) {
        formattedHour = 12;
    } else if (hour === 12) {
        period = "PM";
    } else if (hour > 12) {
        formattedHour = hour - 12;
        period = "PM";
    }

    return formattedHour + ":" + minutes + " " + period;
}


/* 3) Display Booking Summary */

function displayBookingSummary() {

    document.getElementById("payment-movie").textContent =
        bookingData.movieTitle;

    document.getElementById("payment-branch").textContent =
        bookingData.branch;

    document.getElementById("payment-date").textContent =
        bookingData.date;

    document.getElementById("payment-time").textContent =
        formatTime(bookingData.time);

    document.getElementById("payment-seats").textContent =
        bookingData.seats.join(", ");

    document.getElementById("payment-regular").textContent =
        bookingData.regularCount;

    document.getElementById("payment-premium").textContent =
        bookingData.premiumCount;

    document.getElementById("payment-total").textContent =
        bookingData.totalPrice;
}



/* 4) Check Booking Before Displaying */

const validBooking =
    bookingData &&
    typeof bookingData.movieTitle === "string" &&
    typeof bookingData.movieId === "string" &&
    typeof bookingData.branch === "string" &&
    typeof bookingData.date === "string" &&
    typeof bookingData.time === "string" &&
    Array.isArray(bookingData.seats) &&
    bookingData.seats.length > 0 &&
    typeof bookingData.totalPrice === "number";

if (!validBooking) {

    alert("No valid booking found. Please book a movie first.");

    window.location.href = "index.html";

} else {

    displayBookingSummary();

}



/* 5) Payment Form Elements */

const paymentForm = document.getElementById("payment-form");

const cardName = document.getElementById("card-name");
const cardNumber = document.getElementById("card-number");
const expiry = document.getElementById("expiry");
const cvv = document.getElementById("cvv");

const bookingConfirmation =
    document.getElementById("booking-confirmation");

const bookingReference =
    document.getElementById("booking-reference");

const confirmedMethod =
    document.getElementById("confirmed-method");







/* Format Payment Inputs */

// Cardholder Name - Automatically uppercase.
cardName.addEventListener("input", function() {

    cardName.value = cardName.value.toUpperCase();

    // Removes numbers and symbols.
    cardName.value = cardName.value.replace(/[^A-Z ]/g, "");

});


// Card Number - Automatically adds spaces.
cardNumber.addEventListener("input", function() {

    let number = cardNumber.value.replace(/\D/g, "");

    // American Express uses 15 digits in this demo.
    let maxDigits = 16;

    const paymentMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (paymentMethod && paymentMethod.value === "amex") {
        maxDigits = 15;
    }

    number = number.slice(0, maxDigits);

    // Separates the number into groups of four.
    const groups = number.match(/.{1,4}/g);

    if (groups) {
        cardNumber.value = groups.join(" ");
    } else {
        cardNumber.value = "";
    }

});


// Expiry Date - Automatically adds / after MM.
expiry.addEventListener("input", function() {

    let date = expiry.value.replace(/\D/g, "");

    // Maximum four digits: MMYY.
    date = date.slice(0, 4);

    if (date.length >= 2) {
        expiry.value = date.slice(0, 2) + "/" + date.slice(2);
    } else {
        expiry.value = date;
    }

});


// CVV - Allows only three digits.
cvv.addEventListener("input", function() {

    let number = cvv.value.replace(/\D/g, "");

    cvv.value = number.slice(0, 3);

});


// Clears the card number when changing card brands.
const paymentMethods = document.querySelectorAll(
    'input[name="payment-method"]'
);

paymentMethods.forEach(function(method) {

    method.addEventListener("change", function() {
        cardNumber.value = "";
        clearPaymentError(cardNumber);
    });

});






/* 6) Validate Payment Details */

function showPaymentError(field, message) {
    const error = document.getElementById(field.id + "-error");
    error.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.focus();
}

function clearPaymentError(field) {
    if (field.getAttribute("aria-invalid") === "true") {
        document.getElementById(field.id + "-error").textContent = "";
        field.removeAttribute("aria-invalid");
    }
}

const paymentFields = [cardName, cardNumber, expiry, cvv];

paymentForm.addEventListener("input", function(event) {
    if (paymentFields.includes(event.target)) {
        clearPaymentError(event.target);
    }
});

function validatePayment() {
    paymentFields.forEach(clearPaymentError);

    // Retrieves the selected payment method.
    const paymentMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (!paymentMethod) {
        paymentForm.reportValidity();
        return false;
    }

    // Checks required HTML inputs.
    if (!paymentForm.reportValidity()) {
        return false;
    }


    /* Validate Cardholder Name */

    const name = cardName.value.trim();
    const lettersOnly = name.replace(/ /g, "");

    if (
        lettersOnly.length < 8 ||
        !/^[A-Z ]+$/.test(name)
    ) {
        showPaymentError(cardName, "Cardholder name must contain at least 8 letters.");
        return false;
    }


    /* Validate Card Number */

    const number = cardNumber.value.replace(/\D/g, "");

    let requiredDigits = 16;

    if (paymentMethod.value === "amex") {
        requiredDigits = 15;
    }

    if (number.length !== requiredDigits) {
        showPaymentError(cardNumber, `Enter a card number with ${requiredDigits} digits.`);
        return false;
    }


    /* Validate Expiry Date */

    const enteredDate = expiry.value.trim();

    if (!/^\d{2}\/\d{2}$/.test(enteredDate)) {
        showPaymentError(expiry, "Expiry date must follow MM/YY.");
        return false;
    }

    const parts = enteredDate.split("/");

    const month = Number(parts[0]);
    const year = 2000 + Number(parts[1]);

    const today = new Date();

    // Checks that the month is valid.
    if (month < 1 || month > 12) {
        showPaymentError(expiry, "Please enter a valid expiry month.");
        return false;
    }

    // Checks whether the card has expired.
    if (
        year < today.getFullYear() ||
        (year === today.getFullYear() &&
         month < today.getMonth() + 1)
    ) {
        showPaymentError(expiry, "The card expiry date has passed.");
        return false;
    }


    /* Validate CVV */

    if (!/^\d{3}$/.test(cvv.value)) {
        showPaymentError(cvv, "CVV must contain exactly 3 digits.");
        return false;
    }

    return true;
}



/* 7) Generate Booking Reference */

function generateBookingReference() {

    const randomNumber =
        Math.floor(100000 + Math.random() * 900000);

    return "DC-" + randomNumber;
}





/* 8) Display Receipt Information */

function displayReceipt() {

    document.getElementById("receipt-movie").textContent =
        bookingData.movieTitle;

    document.getElementById("receipt-branch").textContent =
        bookingData.branch;

    document.getElementById("receipt-date").textContent =
        bookingData.date;

    document.getElementById("receipt-time").textContent =
        formatTime(bookingData.time);

    document.getElementById("receipt-seats").textContent =
        bookingData.seats.join(", ");

    document.getElementById("receipt-regular").textContent =
        bookingData.regularCount;

    document.getElementById("receipt-premium").textContent =
        bookingData.premiumCount;

    document.getElementById("receipt-total").textContent =
        bookingData.totalPrice;

}







/* 9) Display Booking Confirmation */

let paymentConfirmed = false;

function showConfirmation(reference, method) {

    bookingReference.textContent = reference;
    confirmedMethod.textContent = method;

    // Displays receipt information.
    displayReceipt();

    // Shows the confirmation section.
    bookingConfirmation.hidden = false;

    // Hides the payment form.
    paymentForm.hidden = true;

    // Applies the receipt-only page layout.
    document.body.classList.add("payment-complete");

    paymentConfirmed = true;
}



// Handles payment form submission.
paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (paymentConfirmed) {
        return;
    }

    // Checks the saved booking information.
    if (!validBooking) {
        alert("No valid booking found.");
        return;
    }

    // Validates the demo payment details.
    if (!validatePayment()) {
        return;
    }

    // Retrieves the selected payment method.
    const paymentMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    // Generates a booking reference.
    const reference = generateBookingReference();

    // Creates the confirmation object.
    const confirmationData = {
        reference: reference,
        method: paymentMethod.value
    };

    // Saves the confirmation.
    sessionStorage.setItem(
        "confirmedBooking",
        JSON.stringify(confirmationData)
    );

    // Displays the confirmation.
    showConfirmation(reference, paymentMethod.value);
    document.getElementById("confirmation-heading").focus();

    console.log("Demo booking confirmed:", reference);

});





/* 10) Restore Previous Confirmation */

const storedConfirmation =
    sessionStorage.getItem("confirmedBooking");

if (validBooking && storedConfirmation) {

    try {

        const confirmationData =
            JSON.parse(storedConfirmation);

        if (
            typeof confirmationData.reference === "string" &&
            typeof confirmationData.method === "string"
        ) {

            showConfirmation(
                confirmationData.reference,
                confirmationData.method
            );

        }

    } catch (error) {

        console.log("Unable to restore confirmation:", error);

    }

}



/* 11) Download Booking Receipt  */

const downloadReceipt = document.getElementById("download-receipt");

downloadReceipt.addEventListener("click", function() {

    if (!paymentConfirmed) {
        return;
    }

    window.print(); //opens windows printing interface

});



/* ===== return fix =====*/

/* Return to Booking */ 

const returnButton = document.getElementById("return-button");

if (validBooking && returnButton) {

    returnButton.href =
        "booking.html?movie=" + encodeURIComponent(bookingData.movieId);

}

