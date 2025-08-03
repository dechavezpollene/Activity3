// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...

// 1. Filter movies with rating ≥ 8
const recommendedMovies = movies.filter(movie => movie.rating >= 8);
document.getElementById("topRated").innerHTML =
  recommendedMovies.map(movie => movie.title).join("<br>");

// 2. Format each movie title with genre, rating, and star
const movieDescrip = movies.map(movie => `${movie.title} (${movie.genre}) - ${movie.rating} &#11088`
);
document.getElementById("movieList").innerHTML = movieDescrip.join("<br>");

// 3. Recommend function
const recommend = (movie, minRating = 8) => movie.rating >= minRating;

// Recommended Movies section
const recommendedList = recommendedMovies
  .map(movie => `${movie.title} is highly recommended!!`)
  .join("<br>");
document.getElementById("recommendedList").innerHTML = recommendedList;