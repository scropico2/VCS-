const movies = [
  { title: "Matrica", year: 1997, rating: 8.7 },
  { title: "Avataras", year: 2009, rating: 7.9 },
  { title: "Šrekas", year: 2001, rating: 7.8 },
  { title: "Gladiatorius", year: 2000, rating: 8.5 },
  { title: "Titanikas", year: 1997, rating: 7.6 },
];

function printMovies(list) {
  for (let i = 0; i < list.length; i++) {
    console.log(`${i + 1}. ${list[i].name} (${list[i].year}) -  ${list[i].rating}`);
  }
  console.log(`Filmų: ${list.length}`);
}
printMovies(movies);

function averageRating(list) {
  if (list.length === 0) return 0;

  const total = list.reduce((sum, movie) => {
    return sum + movie.rating;
  }, 0);

  return total / list.length;
}

function bestMovie(list) {
  return list.reduce((best, movie) => {
    return movie.rating > best.rating ? movie : best;
  });
}

console.log(averageRating(movies).toFixed(2));
console.log(bestMovie(movies));

function moviesAfter(list, year) {
  return list.filter((movie) => movie.year > year).map((movie) => movie.title);
}
function sortedByYear(list) {
  return [...list].sort((a, b) => a.year - b.year);
}

function findMovie(list, title) {
  const found = list.find((movie) => movie.title.toLowerCase() === title.toLowerCase());

  return found ? found : "Tokio filmo nera!";
}

printMovies(movies);
console.log(averageRating(movies).toFixed(1));
console.log(bestMovie(movies).title);
console.log(moviesAfter(movies, 2000));
console.log(sortedByYear(movies).map((m) => m.title));
console.log(movies[0].title);
console.log(findMovie(movies, "ŠREKAS"));
console.log(findMovie(movies, "Alus"));
