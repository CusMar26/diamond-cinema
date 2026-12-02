
/* 1) Retrieve Booking Information */

let bookingData = null;
let bookingStorageUnavailable = false;
let storedBooking;

try {
    storedBooking = sessionStorage.getItem("bookingData");
} catch {
    bookingStorageUnavailable = true;
}

if (storedBooking) {
    try {
        bookingData = JSON.parse(storedBooking);
    } catch {
        // The missing-booking message also covers unreadable saved data.
    }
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

function isValidBooking(booking) {
    if (!booking ||
        typeof booking.movieId !== "string" || !booking.movieId.trim() ||
        typeof booking.movieTitle !== "string" || !booking.movieTitle.trim() ||
        typeof booking.branch !== "string" || !booking.branch.trim() ||
        typeof booking.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(booking.date) ||
        new Date(booking.date).toJSON()?.slice(0, 10) !== booking.date ||
        typeof booking.time !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(booking.time) ||
        !Array.isArray(booking.seats) || booking.seats.length === 0 ||
        !booking.seats.every(seat => typeof seat === "string" && /^[A-F][1-8]$/.test(seat)) ||
        new Set(booking.seats).size !== booking.seats.length ||
        !Number.isFinite(booking.totalPrice) || booking.totalPrice <= 0) {
        return false;
    }

    const premiumCount = booking.seats.filter(seat => /^[EF]/.test(seat)).length;
    return booking.premiumCount === premiumCount &&
        booking.regularCount === booking.seats.length - premiumCount;
}

const validBooking = isValidBooking(bookingData);
const returnButton = document.getElementById("return-button");

if (validBooking) {
    displayBookingSummary();
    returnButton.href = "booking.html?movie=" + encodeURIComponent(bookingData.movieId);
} else {
    const recovery = document.getElementById("payment-recovery");
    recovery.textContent = bookingStorageUnavailable
        ? "Browser storage is unavailable. Enable it for this tab, then return to Movies to start a booking."
        : "No valid booking was found in this tab. Return to Movies to select a screening and seats.";
    recovery.hidden = false;
    document.querySelector(".payment-layout").hidden = true;
    returnButton.href = "product.html";
    returnButton.textContent = "Return to Movies ↩";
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

    if (paymentConfirmed || !validBooking) {
        return;
    }

    const storageError = document.getElementById("payment-storage-error");
    storageError.textContent = "";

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

    try {
        sessionStorage.setItem("confirmedBooking", JSON.stringify(confirmationData));
    } catch {
        storageError.textContent =
            "Your confirmation could not be saved. Check that this tab allows browser storage and try again.";
        return;
    }

    // Displays the confirmation.
    showConfirmation(reference, paymentMethod.value);
    document.getElementById("confirmation-heading").focus();

});





/* 10) Restore Previous Confirmation */

if (validBooking) {
    let confirmationData;

    try {
        const storedConfirmation = sessionStorage.getItem("confirmedBooking");
        if (storedConfirmation) {
            confirmationData = JSON.parse(storedConfirmation);
        }
    } catch {
        // A missing or unreadable confirmation leaves the payment form available.
    }

    if (confirmationData &&
        typeof confirmationData.reference === "string" &&
        /^DC-\d{6}$/.test(confirmationData.reference) &&
        ["visa", "mastercard", "amex"].includes(confirmationData.method)) {
        showConfirmation(confirmationData.reference, confirmationData.method);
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
