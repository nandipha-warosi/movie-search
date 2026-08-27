const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const moviesContainer = document.getElementById("movies");

async function searchMovies() {
  const searchTerm = searchInput.value;

  const response = await fetch(
    `http://localhost:5000/api/movies?search=${searchTerm}`
  );

  const movies = await response.json();

  moviesContainer.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");

    movieCard.className = "movie-card";

    movieCard.innerHTML = `
      <h2>${movie.title}</h2>
      <p>Year: ${movie.year}</p>
      <p>Genre: ${movie.genre}</p>
      <p>⭐ ${movie.rating}</p>
      <p>${movie.description}</p>
    `;

    moviesContainer.appendChild(movieCard);
  });
}

searchButton.addEventListener("click", searchMovies);