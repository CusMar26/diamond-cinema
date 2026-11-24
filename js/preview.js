const params = new URLSearchParams(window.location.search); // retrieves the query string from the current URL.

const movieId = params.get("movie");    // retrieves the value associated with the parameter movie.

console.log(movieId); //identify if correct movieId was taken
