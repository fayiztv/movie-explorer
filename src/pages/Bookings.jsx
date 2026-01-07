import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

const Booking = () => {
  const { state } = useLocation();

  if (!state) return null;

  const { movie, date, time } = state;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 to-black">
      <Navbar />

      <div className="flex items-center justify-center h-[100vh]">
        <div className="bg-red-900/80 rounded-3xl w-[600px] p-10 text-center shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-500 flex items-center justify-center text-white text-2xl">
            ✓
          </div>

          <h2 className="text-white text-xl font-semibold mb-1">
            Booking Successful
          </h2>
          <p className="text-white/70 text-sm mb-6">For {movie.Title}</p>

          <div className="rounded-xl p-4 text-white">
            <div className="relative w-fit mx-auto mb-7">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/200x300"
                }
                alt="back-ticket"
                className="w-32 rounded-lg absolute -left-3 top-2 -rotate-7 opacity-70"
              />

              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/200x300"
                }
                alt={movie.Title}
                className="w-32 rounded-lg relative z-10"
              />
            </div>

            <p className="font-semibold text-sm">{movie.Title}</p>
            <p className="text-xs text-white mt-1">
              {date} | {time}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
