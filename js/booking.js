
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
        poster: "../images/pacific rim.jpg"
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
        poster: "../images/home-alone.jpg"
    },

    "turbo": {
        title: "Turbo",
        poster: "../images/turbo.jpg"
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

/* Functiont that converts 24-hour time into 12-hour AM/PM format */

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


/*========================Cinema Seats=================================*/


/* 8) Generate Cinema Seats*/

// Retrieves the HTML container for the seats.
const seatContainer = document.getElementById("seat-container");

// Defines the six rows of the cinema.
const seatRows = ["A", "B", "C", "D", "E", "F"];

// Defines how many seats each row contains.
const seatsPerRow = 8;

// Loops through each row.
seatRows.forEach(function(row) { //outer loop

    // Creates a container for the current row.
    const rowContainer = document.createElement("div");

    // Assigns a class for CSS styling.
    rowContainer.classList.add("seat-row");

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
        if (row === "E" || row === "F") {
            seat.classList.add("premium");
        } else {
            seat.classList.add("regular");
        }

        // Adds the new seat to the current row.
        rowContainer.appendChild(seat);

    }

    // Adds the completed row to the seat container.
    seatContainer.appendChild(rowContainer);

});


