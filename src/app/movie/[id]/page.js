import { getMovieById } from "@/services/omdb";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const movie = await getMovieById(id);

  return {
    title: movie.Title || "Movie Details",
    description: movie.Plot || "Movie information",
  };
}

export default async function MoviePage({ params }) {
  const { id } = await params;

  const movie = await getMovieById(id);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto p-8">
        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={movie.Poster}
            alt={movie.Title}
            className="rounded-xl"
          />

          <div>
            <h1 className="text-5xl font-bold mb-4">
              {movie.Title}
            </h1>

            <p className="mb-6">{movie.Plot}</p>

            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>IMDb:</strong> {movie.imdbRating}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
          </div>

        </div>
      </div>
    </main>
  );
}