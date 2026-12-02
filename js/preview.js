
/* Retrieve selected movie(comes from index/product) from url */

// Retrieves the query parameters from the current page URL.
const params = new URLSearchParams(window.location.search);

// Gets the movie identifier passed by the Book Now link.
// Example: preview.html?movie=pacific-rim
const movieId = params.get("movie");

// Displays the selected movie ID in the console for debugging.
console.log(movieId);


/* stores movie details */

// Stores movie details in an object.
// Each movie has a unique identifier used to retrieve its information.
const movies = {
    "pacific-rim": {
        title: "Pacific Rim",
        director: "Guillermo del Toro",
        actors: "Charlie Hunnam, Idris Elba, Rinko Kikuchi",
        trailer: "https://www.youtube.com/embed/5guMumPFBag"
    },

    "avengers-endgame": {
        title: "Avengers: Endgame",
        director: "Anthony Russo, Joe Russo",
        actors: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
        trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },

    "home-alone": {
        title: "Home Alone",
        director: "Chris Columbus",
        actors: "Macaulay Culkin, Joe Pesci, Daniel Stern",
        trailer: "https://www.youtube.com/embed/jEDaVHmw7r4"
    },

    "turbo": {
        title: "Turbo",
        director: "David Soren",
        actors: "Ryan Reynolds, Paul Giamatti, Michael Peña",
        trailer: "https://www.youtube.com/embed/VlRtm8Gh9PQ"
    },

    "hows-of-us": {
        title: "The Hows of Us",
        director: "Cathy Garcia-Sampana",
        actors: "Kathryn Bernardo, Daniel Padilla, Darren Espanto",
        trailer: "https://www.youtube.com/embed/9C5w28q6JgA"
    },

    "project-hail-mary": {
        title: "Project Hail Mary",
        director: "Phil Lord, Christopher Miller",
        actors: "Ryan Gosling, Sandra Hüller, James Ortiz",
        trailer: "https://www.youtube.com/embed/m08TxIsFTRI"
    },

    "the-odyssey": {
        title: "The Odyssey",
        director: "Christopher Nolan",
        actors: "Matt Damon, Tom Holland, Anne Hathaway",
        trailer: "https://www.youtube.com/embed/Mzw2ttJD2qQ"
    },

    "sinners": {
        title: "Sinners",
        director: "Ryan Coogler",
        actors: "Michael B. Jordan, Hailee Steinfeld, Jack O'Connell",
        trailer: "https://www.youtube.com/embed/bKGxHflevuk"
    },

    "avatar-fire-ash": {
        title: "Avatar: Fire and Ash",
        director: "James Cameron",
        actors: "Sam Worthington, Zoe Saldaña, Sigourney Weaver",
        trailer: "https://www.youtube.com/embed/nb_fFj_0rq8"
    },

    "michael": {
        title: "Michael",
        director: "Antoine Fuqua",
        actors: "Jaafar Jackson, Colman Domingo, Nia Long",
        trailer: "https://www.youtube.com/embed/AuYmKbtnmEA"
    },

    "dark-knight": {
        title: "The Dark Knight",
        director: "Christopher Nolan",
        actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },

    "coach-carter": {
        title: "Coach Carter",
        director: "Thomas Carter",
        actors: "Samuel L. Jackson, Rob Brown, Channing Tatum",
        trailer: "https://www.youtube.com/embed/d_GleoanbPE"
    },

    "oppenheimer": {
        title: "Oppenheimer",
        director: "Christopher Nolan",
        actors: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
        trailer: "https://www.youtube.com/embed/bK6ldnjE3Y0"
    },

    "obsession": {
        title: "Obsession",
        director: "Curry Barker",
        actors: "Michael Johnston, Inde Navarrette, Cooper Tomlinson",
        trailer: "https://www.youtube.com/embed/gMC8kkwbIQQ"
    },

    "interstellar": {
        title: "Interstellar",
        director: "Christopher Nolan",
        actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },

    "godzilla-minus-zero": {
        title: "Godzilla Minus Zero",
        director: "Takashi Yamazaki",
        actors: "Ryunosuke Kamiki, Minami Hamabe, Yuki Yamada",
        trailer: "https://www.youtube.com/embed/kw0YhiqOPFg"
    }
};


/* identify selected movie*/

// Retrieves the movie object matching the ID from the URL.
// Example: movies["pacific-rim"] returns Pacific Rim's information.
const selectedMovie = movies[movieId];

// Displays the retrieved movie information for debugging.
console.log(selectedMovie);


/* display movie information */

// Checks whether the selected movie exists in the movies object.
if (selectedMovie) {

    // Updates the movie title in preview.html.
    document.getElementById("movie-title").textContent =
        selectedMovie.title;

    // Displays the director of the selected movie.
    document.getElementById("movie-director").textContent =
        "Director: " + selectedMovie.director;

    // Displays the main actors of the selected movie.
    document.getElementById("movie-actors").textContent =
        "Main Actors: " + selectedMovie.actors;
    
    // Directs the user to booking.html for the selected movie.
    document.getElementById("link-booking-button").href =
        "booking.html?movie=" + encodeURIComponent(movieId);

    // Checks whether a trailer URL is available for the movie.
    if (selectedMovie.trailer) {

        // Loads the selected movie's YouTube trailer into the iframe.
        const trailer = document.getElementById("movie-trailer");
        trailer.title = selectedMovie.title + " trailer";
        trailer.src = selectedMovie.trailer;

    } else {

        // Hides the iframe if the movie has no trailer URL.
        document.getElementById("movie-trailer").hidden = true;
    }

} else {

    // Displays an error message if the movie ID does not exist.
    document.getElementById("movie-title").textContent =
        "Movie not found";

    // Hides the trailer when no matching movie is found.
    document.getElementById("movie-trailer").hidden = true;
}
