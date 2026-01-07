import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
     className="min-w-[180px] md:min-w-[220px] rounded-xl overflow-hidden transform hover:scale-105 transition duration-300">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.Title}
        className="rounded-xl h-56 object-cover"
      />
    </div>
  );
}
