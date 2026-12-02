
/*========================Movie Details=================================*/

/* 1) Retrieve selected movie*/

// Retrieves the query parameters from the current URL.
const params = new URLSearchParams(window.location.search);

// Retrieves the movie identifier passed from preview.html.
// Example: booking.html?movie=pacific-rim
const movieId = params.get("movie"); // we can access movie as again,

// Displays the movie identifier in the console for debugging.
console.log("Selected Movie ID:", movieId);


/* 2) Store movie information */

const movies = {
    "pacific-rim": {
        title: "Pacific Rim",
        poster: "../images/pacific-rim-optimized.jpg"
    },

    "interstellar": {
        title: "Interstellar",
        poster: "../images/interstellar.jpeg"
    },

    "avengers-endgame": {
        title: "Avengers: Endgame",
        poster: "../images/endgame.jpeg"
    },

    "home-alone": {
        title: "Home Alone",
        poster: "../images/home-alone-optimized.jpg"
    },

    "turbo": {
        title: "Turbo",
        poster: "../images/turbo-optimized.jpg"
    },

    "hows-of-us": {
        title: "The Hows of Us",
        poster: "../images/howsofus.jpg"
    },
    "project-hail-mary": {
        title: "Project Hail Mary",
        poster: "../images/project-hail-mary.jpeg"
    },

    "the-odyssey": {
        title: "The Odyssey",
        poster: "../images/odyssey.jpeg"
    },

    "sinners": {
        title: "Sinners",
        poster: "../images/sinners.jpeg"
    },

    "avatar-fire-ash": {
        title: "Avatar: Fire and Ash",
        poster: "../images/avatar.jpeg"
    },
    "michael": {
        title: "Michael",
        poster: "../images/michael-jack.jpeg"
    },
    "dark-knight": {
        title: "The Dark Knight",
        poster: "../images/dark-knight-batman.jpeg"
    },
    "oppenheimer": {
        title: "Oppenheimer",
        poster: "../images/oppenheimer.jpeg"
    },
    "obsession": {
        title: "Obsession",
        poster: "../images/obsession.jpeg"
    },
    "godzilla-minus-zero": {
        title: "Godzilla Minus Zero",
        poster: "../images/godzilla.jpeg"
    },

    "coach-carter": {
        title: "Coach Carter",
        poster: "../images/coach-carter.jpeg"
    }
};



/* 3) Display selected movie */

const selectedMovie = movies[movieId];


/*debug*/
console.log("Selected movie:", selectedMovie);
console.log("Movie ID:", movieId);

if (selectedMovie) {

    document.getElementById("booking-movie-title").textContent =
        selectedMovie.title;

    document.getElementById("booking-movie-poster").src =
        selectedMovie.poster;

    document.getElementById("booking-movie-poster").alt =
        selectedMovie.title + " Poster";

    document.getElementById("summary-movie").textContent =
        selectedMovie.title; /*places movie title*/

} else {

    document.getElementById("booking-movie-title").textContent =
        "Movie not found";

    document.getElementById("booking-movie-poster").hidden = true;

    document.getElementById("proceed-payment").disabled = true;
}


/*==============================Movie Details=================================*/
/*================================Showtimes==================================*/

/*4) Store Movie Showtimes */

const showtimes = {
    "pacific-rim": ["13:00", "16:00", "19:00"],
    "avengers-endgame": ["11:30", "15:00", "19:30"],
    "home-alone": ["12:00", "15:00", "18:00"],
    "turbo": ["10:30", "13:30", "16:30"],
    "hows-of-us": ["12:30", "16:00", "20:00"],
    "project-hail-mary": ["11:00", "15:30", "20:30"],
    "the-odyssey": ["12:00", "17:00", "21:30"],
    "sinners": ["14:00", "18:30", "22:00"],
    "avatar-fire-ash": ["11:30", "16:30", "21:00"],
    "michael": ["13:00", "17:30", "21:30"],
    "dark-knight": ["12:30", "17:00", "20:30"],
    "coach-carter": ["11:00", "15:00", "19:00"],
    "oppenheimer": ["12:00", "16:30", "21:00"],
    "obsession": ["15:00", "19:00", "22:30"],
    "interstellar": ["14:00", "18:00", "21:00"],
    "godzilla-minus-zero": ["13:30", "17:30", "21:30"]
};


/* 5) Display Movie Showtimes */

// Finds the showtime dropdown in booking.html.
const timeSelect = document.getElementById("time");

// Retrieves the screening times for the selected movie. Else, empty array used
const selectedShowtimes = showtimes[movieId] || [];

/* Function that converts 24-hour time into 12-hour AM/PM format */

function formatTime(time24) {
    const parts = time24.split(":");    // split detects ":" then splits values based on there. Ex: "13:00" becomes "13","00"
    const hour = parseInt(parts[0]);
    const minutes = parts[1];

    let formattedHour = hour;
    let period = "AM";

    if (hour === 0) {
        formattedHour = 12;
        period = "AM";
    } else if (hour === 12) {
        formattedHour = 12;
        period = "PM";
    } else if (hour > 12) {
        formattedHour = hour - 12;
        period = "PM";
    } else {
        formattedHour = hour;
        period = "AM";
    }

    return formattedHour + ":" + minutes + " " + period;
}




// Goes through each showtime in the selected movie's array. (Loops through array once)
selectedShowtimes.forEach(

    function (time) {

        // Creates a new option element.
        const option = document.createElement("option");

        // Sets the value that will be retrieved by JavaScript.
        option.value = time; //option will be holding time because of .value

        // Sets the text displayed to the user.
        option.textContent = formatTime(time); // changes html option content according to the format function

        // Adds the option to the showtime dropdown.
        timeSelect.appendChild(option);
    }
);

/* 6) Set minimum date selected */

// Retrieves the date input from booking.html.
const movieDate = document.getElementById("movie-date");

// Gets today's date based on the user's local time.
const today = new Date();

// Formats today's date as YYYY-MM-DD.
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0"); // month + 1 because html starts at 0 January and JavaScript would not understand
const day = String(today.getDate()).padStart(2, "0");// padstart adds a 0 when returned value by html is 1 element, else, keep 2

const minimumDate = `${year}-${month}-${day}`;

// Sets the earliest selectable date to today.
movieDate.min = minimumDate; // min pertains to the min in html though not declared there min directly



/*  7) Update screening details summary */

// we don't need to retrieve the date and time dropdowns again because already declared

// Retrieves the cinema branch dropdown.
const branchSelect = document.getElementById("branch");

// Retrieves the Booking Summary elements.
const summaryLocation = document.getElementById("summary-location");
const summaryDate = document.getElementById("summary-date");
const summaryTime = document.getElementById("summary-time");


// Updates the selected cinema branch.
branchSelect.addEventListener("change", function() {

    summaryLocation.textContent =
        branchSelect.options[branchSelect.selectedIndex].textContent;

});

// Updates the selected movie date.
movieDate.addEventListener("change", function() {

    summaryDate.textContent = movieDate.value;

});

// Updates the selected movie showtime.
timeSelect.addEventListener("change", function() {

    summaryTime.textContent = formatTime(timeSelect.value);

});

/*========================Cinema Seats=================================*/


/* 8) Generate Cinema Seats*/

// Retrieves the HTML container for the seats.
const seatContainer = document.getElementById("seat-container");

// Defines the six rows of the cinema.
const seatRows = ["A", "B", "C", "D", "E", "F"];

// Defines how many seats each row contains.
const seatsPerRow = 8;

// Stores the IDs of seats selected by the customer.
const selectedSeats = []; // For seat SELECTION


/* 9) Booking Summary Elements */

// Retrieves the HTML elements that display booking information.
const selectedSeatsDisplay = document.getElementById("selected-seats");

const regularCountDisplay = document.getElementById("regular-count");

const premiumCountDisplay = document.getElementById("premium-count");

const totalPriceDisplay = document.getElementById("total-price");
const bookingStatus = document.getElementById("booking-status");
const seatSelectionHeading = document.getElementById("seat-selection-heading");
const seatSelectionError = document.getElementById("seat-selection-error");



/* 10) Update Booking Summary */

function updateBookingSummary() {

    // Stores the number of selected regular and premium seats.
    let regularCount = 0;
    let premiumCount = 0;

    // Loops through every selected seat.
    selectedSeats.forEach(function(seatId) {

        // Retrieves the first character of the seat ID.
        const row = seatId.charAt(0);

        // Determines the type of seat.
        if (row === "E" || row === "F") {

            premiumCount++;

        } else {

            regularCount++;

        }

    });

    // Calculates the total ticket price.
    const totalPrice = (regularCount * 45) + (premiumCount * 65);

    // Displays the selected seat IDs.
    if (selectedSeats.length === 0) {

        selectedSeatsDisplay.textContent = "No seats selected";

    } else {

        selectedSeatsDisplay.textContent = selectedSeats.join(", ");

    }

    // Updates the number of regular and premium seats.
    regularCountDisplay.textContent = regularCount;
    premiumCountDisplay.textContent = premiumCount;

    // Updates the total price.
    totalPriceDisplay.textContent = totalPrice;

    const seatCount = selectedSeats.length;
    const seatLabel = seatCount === 1 ? "seat" : "seats";
    bookingStatus.textContent = `${seatCount} ${seatLabel} selected. Total: ${totalPrice} QAR.`;

}

/*================================================*/


// Loops through each row.
seatRows.forEach(function(row) { //outer loop

    // Creates a container for the current row.
    const rowContainer = document.createElement("div");

    // Assigns a class for CSS styling.
    rowContainer.classList.add("seat-row");
    
    // NEW: Creates the row label (A, B, C, D, E, F).
    const rowLabel = document.createElement("span");

    // Sets the displayed letter based on the current row.
    rowLabel.textContent = row;

    // Adds a class so we can style the label in CSS.
    rowLabel.classList.add("row-label");

    // Places the label at the beginning of the row.
    rowContainer.appendChild(rowLabel);

    // Generates eight seats for the current row.
    for (let seatNumber = 1; seatNumber <= seatsPerRow; seatNumber++) { //inner loop

        // Creates a unique seat identifier (A1, A2, B1, etc.).
        const seatId = row + seatNumber;

        // Creates a button for the seat.
        const seat = document.createElement("button");

        // Prevents the button from submitting a form.
        seat.type = "button";

        // Displays the seat number.
        seat.textContent = seatNumber;

        // Assigns the shared seat class.
        seat.classList.add("seat");

        // Stores the unique seat ID in an HTML data attribute.
        seat.dataset.seatId = seatId;

        // Rows E and F are premium seats at the back.
        const isPremium = row === "E" || row === "F";
        seat.classList.add(isPremium ? "premium" : "regular");
        seat.setAttribute("aria-label", `Seat ${seatId}, ${isPremium ? "Premium, 65" : "Regular, 45"} QAR`);
        seat.setAttribute("aria-pressed", "false");


        // Customer Seat Selection Detection //


        /* Detects when the customer clicks a seat. */
        seat.addEventListener("click", function() {

            // Retrieves the unique ID of the clicked seat.
            const clickedSeat = seat.dataset.seatId;

            // Checks whether the seat is already selected.
            if (selectedSeats.includes(clickedSeat)) {

                // Removes the seat from the array.
                const index = selectedSeats.indexOf(clickedSeat);
                selectedSeats.splice(index, 1);

                // Removes the selected styling.
                seat.classList.remove("selected");

            } else {

                // Adds the seat ID to the array.
                selectedSeats.push(clickedSeat);

                // Applies the selected styling.
                seat.classList.add("selected");
            }

            const isSelected = selectedSeats.includes(clickedSeat);
            seat.setAttribute("aria-pressed", String(isSelected));
            if (isSelected) {
                seatSelectionError.textContent = "";
            }
            updateBookingSummary();

            // Displays the current selection for testing.
            console.log("Selected Seats:", selectedSeats);

            });



                // Adds the new seat to the current row.
                rowContainer.appendChild(seat);

    }

    // Adds the completed row to the seat container.
    seatContainer.appendChild(rowContainer);

});


/* =============STAGE 5 — BOOKING VALIDATION AND PAYMENT ========*/

/* 11) Validate Booking Details */

const proceedPaymentButton =
    document.getElementById("proceed-payment");

const screeningForm =
    document.getElementById("screening-form");

const screeningError = document.getElementById("screening-error");
let invalidScreeningField = null;

function clearScreeningError() {
    if (invalidScreeningField) {
        invalidScreeningField.removeAttribute("aria-invalid");
        invalidScreeningField.removeAttribute("aria-describedby");
        invalidScreeningField = null;
    }
    screeningError.textContent = "";
}

function showScreeningError(field, message) {
    invalidScreeningField = field;
    screeningError.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", screeningError.id);
    field.focus();
}

screeningForm.addEventListener("change", function(event) {
    if (event.target === invalidScreeningField ||
        (event.target === movieDate && invalidScreeningField === timeSelect)) {
        clearScreeningError();
    }
});

function validateBooking() {
    clearScreeningError();
    seatSelectionError.textContent = "";

    // Checks whether a valid movie was selected.
    if (!selectedMovie) {
        alert("Please select a valid movie.");
        return false;
    }

    // Retrieves the current local date and time.
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    // Updates the minimum date before validation.
    movieDate.min = `${year}-${month}-${day}`;

    // Checks required form fields.
    const invalidField = screeningForm.querySelector("input:invalid, select:invalid");
    if (invalidField) {
        showScreeningError(invalidField, invalidField.validationMessage);
        return false;
    }

    // Checks that the showtime belongs to the movie.
    if (!selectedShowtimes.includes(timeSelect.value)) {
        showScreeningError(timeSelect, "Please select a valid showtime.");
        return false;
    }

    // Combines the selected date and showtime.
    const screeningDateTime = new Date(
        movieDate.value + "T" + timeSelect.value + ":00"
    );

    // Checks that the screening is still in the future.
    if (
        Number.isNaN(screeningDateTime.getTime()) ||
        screeningDateTime <= now
    ) {
        showScreeningError(timeSelect, "Please select a future screening time.");
        return false;
    }

    // Checks whether the customer selected any seats.
    if (selectedSeats.length === 0) {
        seatSelectionError.textContent = "Please select at least one seat.";
        seatSelectionHeading.focus();
        return false;
    }

    return true;
}




/* 12) Calculate Booking Totals */

function calculateBookingTotal() {

    let regularCount = 0;
    let premiumCount = 0;

    selectedSeats.forEach(function(seatId) {

        const row = seatId.charAt(0);

        if (row === "E" || row === "F") {
            premiumCount++;
        } else {
            regularCount++;
        }

    });

    return {
        regularCount: regularCount,
        premiumCount: premiumCount,
        totalPrice: (regularCount * 45) + (premiumCount * 65)
    };
}

/* 13) Create Booking Data */

function createBookingData() {

    const totals = calculateBookingTotal();

    const branchName =
        branchSelect.options[branchSelect.selectedIndex].textContent;

    const bookingData = {
        movieId: movieId,
        movieTitle: selectedMovie.title,
        branch: branchName,
        date: movieDate.value,
        time: timeSelect.value,
        seats: [...selectedSeats],
        regularCount: totals.regularCount,
        premiumCount: totals.premiumCount,
        totalPrice: totals.totalPrice
    };

    return bookingData;
}




/* 14) Proceed to Payment */

/* Transfers information to payment.html */

proceedPaymentButton.addEventListener("click", function() {

    // Step 1: Validate booking.
    if (!validateBooking()) {
        return;
    }

    // Debugging: Displays the seats before saving.
    console.log("Seats before saving:", selectedSeats);

    // Step 2: Collect booking information.
    const bookingData = createBookingData();

    // Step 3: Store booking information.
    sessionStorage.setItem(
        "bookingData",
        JSON.stringify(bookingData)
    );

    // Clears confirmation from the previous booking. -- So no reference id will be repeated
    sessionStorage.removeItem("confirmedBooking");

    // Debugging: Displays the object before serialization.
    console.log("Booking saved:", bookingData);

    // Debugging: Retrieves the actual stored object.
    console.log(
        "Stored Booking:",
        JSON.parse(sessionStorage.getItem("bookingData"))
    );

    // Step 4: Navigate to payment page.
    window.location.href = "payment.html";


    // use this instead of <a> because we are performing validation, 
    // and creating a booking object, and saving before navigating.

});


