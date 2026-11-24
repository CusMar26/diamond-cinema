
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