const movies = require("../data/movies.data");

function validateMovieData(data) {
  const { tittle, genre, year, rating } = data;

  if (typeof tittle !== "string" || tittle.trim() === "") {
    return "The 'tittle' field is required and must be a non-empty string";
  }

  if (typeof genre !== "string" || genre.trim() === "") {
    return "The 'genre' field is required and must be a non-empty string";
  }

  if (!Number.isInteger(year) || year < 1888) {
    return "The 'year' field must be a valid integer year";
  }

  if (typeof rating !== "number" || rating < 0 || rating > 10) {
    return "The 'rating' field must be a number between 0 and 10";
  }

  return null;
}

function getAllMovies(req, res) {
  res.status(200).json(movies);
}

function getMovieById(req, res) {
  const id = Number.parseInt(req.params.id, 10);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Movie id must be a number" });
  }

  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  return res.status(200).json(movie);
}

function createMovie(req, res) {
  const validationError = validateMovieData(req.body);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const newMovie = {
    id: movies.length ? movies[movies.length - 1].id + 1 : 1,
    tittle: req.body.tittle.trim(),
    genre: req.body.genre.trim(),
    year: req.body.year,
    rating: req.body.rating,
  };

  movies.push(newMovie);

  return res.status(201).json(newMovie);
}

function updateMovie(req, res) {
  const id = Number.parseInt(req.params.id, 10);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Movie id must be a number" });
  }

  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Movie not found" });
  }

  const validationError = validateMovieData(req.body);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const updatedMovie = {
    id,
    tittle: req.body.tittle.trim(),
    genre: req.body.genre.trim(),
    year: req.body.year,
    rating: req.body.rating,
  };

  movies[index] = updatedMovie;

  return res.status(200).json(updatedMovie);
}

function deleteMovie(req, res) {
  const id = Number.parseInt(req.params.id, 10);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Movie id must be a number" });
  }

  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Movie not found" });
  }

  movies.splice(index, 1);

  return res.status(204).send();
}

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
