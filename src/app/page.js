import { getMovies } from "@/services/omdb";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";

export default async function HomePage() {
  const movies = await getMovies();

  return (
    <main className="min-h-screen bg-black text-white">

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold text-center mb-8">
          🎬 Cine Stream
        </h1>

        <div className="flex justify-center mb-10">
          <SearchBar />
        </div>

        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-6
        ">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
            />
          ))}
        </div>

      </div>

    </main>
  );
}
