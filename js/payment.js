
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

if (
    !bookingData ||
    typeof bookingData.movieTitle !== "string" ||
    typeof bookingData.branch !== "string" ||
    typeof bookingData.date !== "string" ||
    typeof bookingData.time !== "string" ||
    !Array.isArray(bookingData.seats) ||
    bookingData.seats.length === 0 ||
    typeof bookingData.totalPrice !== "number"
) {

    alert("No valid booking found. Please book a movie first.");

    window.location.href = "index.html";

} else {

    displayBookingSummary();

}


/* 5) Prepare Payment Form for Stage 5.5 */

const paymentForm = document.getElementById("payment-form");

paymentForm.addEventListener("submit", function(event) {

    // Prevents the browser from refreshing or navigating.
    event.preventDefault();

    // Payment validation and confirmation will be added in Stage 5.5.

});
