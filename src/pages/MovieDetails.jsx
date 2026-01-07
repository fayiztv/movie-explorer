import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getMovieDetails } from "../services/api";
import image from "../assets/image.jpg";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState(15);
  const [selectedShow, setSelectedShow] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  console.log(movie?.Actors);

  //   if (!movie) return <div className="text-white">Loading...</div>;

  return (
    <div className="w-screen min-h-screen bg-red-950 overflow-x-hidden">
      <Navbar />

      <div className="relative h-[75vh] w-full">
        <div
          className="absolute inset-0 bg-cover bg-[center_-90px]"
          style={{
            backgroundImage: `url(${image})`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/0 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/0 to-black" />

        <div className="relative z-10 flex items-center h-full px-16 gap-12">
          <img
            src={
              movie?.Poster !== "N/A"
                ? movie?.Poster
                : "https://via.placeholder.com/300x450"
            }
            className="w-64 rounded-2xl shadow-2xl mt-10"
          />

          <div className="text-white max-w-2xl">
            <h1 className="text-4xl font-semibold mb-4">{movie?.Title}</h1>

            <div className="flex flex-wrap gap-3 text-sm mb-6">
              <span className="px-3 py-1 bg-white/10 rounded-full">UA16+</span>
              <span className="px-3 py-1 bg-white/10 rounded-full">
                {movie?.Genre}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full">
                {movie?.Runtime}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full">
                English
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full">
                ⭐ {movie?.imdbRating}
              </span>
            </div>

            <div className="bg-red-600 w-40 hover:bg-red-700 transition px-10 py-3 rounded-xl font-medium">
              Book Now
            </div>
          </div>
        </div>
      </div>

      <div className="bg-red-950 px-16 py-14 ml-20">
        <h2 className="text-white text-xl font-semibold mb-4">
          About The Movie
        </h2>

        <p className="text-gray-300 max-w-5xl leading-relaxed text-sm">
          {movie?.Plot}
        </p>
        <div className="mt-10">
          <h3 className="text-white mb-4">Cast</h3>

          <div className="flex gap-6 overflow-x-auto pb-4 ">
            {movie?.Actors?.split(",").map((actor, index) => (
              <div
                key={index}
                className="min-w-[180px] bg-white/5 rounded-xl p-4 text-white"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full mb-3" />
                <p className="text-sm font-medium">{actor.trim()}</p>
                <p className="text-xs text-gray-400">Actor</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 bg-gradient-to-b from-red-900/90 to-red-900/90 rounded-t-3xl rounded-b-none p-10 ml-20 mr-20">
        <div className="flex gap-6 mb-10">
          {[
            { day: "Fri", date: 12 },
            { day: "Sat", date: 13 },
            { day: "Sun", date: 14 },
            { day: "Mon", date: 15 },
            { day: "Thu", date: 16 },
            { day: "Fri", date: 17 },
            { day: "Sat", date: 18 },
          ].map((d) => (
            <div
              key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={`cursor-pointer text-center px-4 py-2 rounded-xl ${
                selectedDate === d.date
                  ? "bg-white text-black font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <p className="text-lg">{d.date}</p>
              <p className="text-xs">{d.day}</p>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 font-semibold">
              cine
            </div>

            <div className="text-white">
              <p className="font-medium">
                Cinépolis Gokulam Mall Arayidathpalam, Kozhikode
              </p>
              <p className="text-xs text-white/60">
                2.5km Away · Non Refundable
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              "06:40 AM",
              "08:00 AM",
              "10:40 AM",
              "12:00 PM",
              "02:40 PM",
              "04:40 PM",
              "07:40 PM",
              "09:40 PM",
            ].map((time, index) => (
              <div
                key={index}
                onClick={() => setSelectedShow(time)}
                className={`cursor-pointer rounded-xl px-6 py-3 border text-center ${
                  selectedShow === time
                    ? "bg-white text-black border-white"
                    : "border-white/20 text-white/80 hover:bg-white/10"
                }`}
              >
                <p className="text-sm font-medium">{time}</p>
                <p className="text-xs text-black">Dolby 7.1</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 p-10">
        <div className="text-white">
          <p className="text-xs text-white/60">Selected</p>
          <p className="text-lg font-semibold">1 Seat</p>
        </div>

        <button
          disabled={!selectedShow}
          onClick={() =>
            navigate("/booking", {
              state: {
                movie,
                date: selectedDate,
                time: selectedShow,
              },
            })
          }
          className={`px-10 py-3 rounded-xl font-semibold transition ${
            selectedShow
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-red-600/40 text-white/50 cursor-not-allowed"
          }`}
        >
          Proceed to Pay
        </button>
      </div>
    </div>
  );
}
