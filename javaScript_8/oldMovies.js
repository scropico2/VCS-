const movies = [
  { title: "Matrica", year: 1999, ratings: [9, 8, 10] },
  { title: "Šrekas", year: 2001, ratings: [] },
  { title: "Titanikas", year: 1997 },
];

function average(list = []) {
  if (list.length === 0) {
    return 0;
  }

  const sum = list.reduce((acc, rating) => acc + rating, 0);
  return sum / list.length;
}

console.log(average(movies[0].ratings));

/// old code!

/*

var movies = [
  { title: "Matrica", year: 1999, ratings: [9, 8, 10] },
  { title: "Šrekas", year: 2001, ratings: [] },
  { title: "Titanikas", year: 1997 },
];
 
function average(list) {
  if (!list || list.length === 0) {
    return 0;
  }
 
  var sum = 0;
 
  for (var i = 0; i < list.length; i++) {
    sum = sum + list[i];
  }
 
  return sum / list.length;
}
 
function label(movie) {
  var title = movie.title;
  var year = movie.year;
 
  return title + " (" + year + "): " + average(movie.ratings).toFixed(1);
}
 
for (var i = 0; i < movies.length; i++) {
  console.log(label(movies[i]));
}

*/
