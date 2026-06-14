import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.imdbID}`}>
      <div className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300">

        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450"
          }
          alt={movie.Title}
          className="w-full h-100 object-cover"
        />

        <div className="p-4">
          <h2 className="text-lg font-bold">
            {movie.Title}
          </h2>

          <p className="text-gray-400">
            {movie.Year}
          </p>
        </div>

      </div>
    </Link>
  );
}