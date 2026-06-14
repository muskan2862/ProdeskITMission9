const API_KEY = process.env.OMDB_API_KEY;

export async function getMovies() {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=batman`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  const data = await response.json();

  return data.Search || [];
}

export async function getMovieById(id) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );

  return response.json();
}