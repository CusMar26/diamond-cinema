const params = new URLSearchParams(window.location.search);

const movieId = params.get("movie");

console.log(movieId); //identify if correct movieId was taken
