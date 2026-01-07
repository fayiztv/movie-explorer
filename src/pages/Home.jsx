import { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/api";
import image from "../assets/image.jpg";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [page, setPage] = useState(1);

  const sliderRef = useRef(null);

  const RANDOM_KEYWORDS = [
    "Avengers",
    "Batman",
    "Spider",
    "Mission",
    "Harry",
    "Star",
    "Fast",
    "Matrix",
  ];

  const getRandomKeyword = () =>
    RANDOM_KEYWORDS[Math.floor(Math.random() * RANDOM_KEYWORDS.length)];
  

  useEffect(() => {
  const fetchTrending = async () => {
    try {
      const keyword = getRandomKeyword();
      const data = await searchMovies(keyword, 1);

      setTrendingMovies((data.Search || []).slice(0, 6));
    } catch (err) {
      console.log(err);
    }
  };

  fetchTrending();
}, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  const fetchMovies = async (search = query, pg = page) => {
    try {
      const finalSearch =
        search && search.trim().length > 0 ? search : getRandomKeyword();

      const data = await searchMovies(finalSearch, pg);
      setMovies(data.Search || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      setPage(1);
      fetchMovies(query, 1);
    }, 500);

    return () => clearTimeout(delay);
  }, [query]);

  useEffect(() => {
    fetchMovies(query, page);
  }, [page]);

  return (
    <div className="min-h-screen w-screen bg-red-900 overflow-x-hidden">
      <Navbar query={query} setQuery={setQuery} />

      <div className="relative h-screen w-full ">
        <div
          className="absolute inset-0 bg-cover bg-[center_-30px]"
          style={{ backgroundImage: `url(${image})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/0 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-red/100 via-black/0 to-transparent" />

        <div className="relative z-10 h-full flex items-center px-10 ml-20">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl leading-tight">
              Spider man <br /> No Way Home
            </h1>

            <div className="flex items-center gap-3 mt-4 text-sm text-gray-300">
              <span className="bg-yellow-400 text-black font-semibold px-2 py-0.5 rounded">
                IMDb
              </span>
              <span>8.2</span>
              <span className="text-gray-500">(12,827)</span>
              <span>•</span>
              <span>2021</span>
              <span>•</span>
              <span>1 hour 55 minutes</span>
              <span>•</span>
              <span>Sci-fi</span>
            </div>

            <p className="mt-5 text-gray-300 text-sm leading-relaxed">
              Scelerisque sed ultricies tristique. Mi in vivamus aliquam varius
              eu felis. Id ultricies diam turpis mi tincidunt. Ut morbi sed urna
              tempor imperdiet eu scelerisque egestas.
              <span className="text-yellow-400 cursor-pointer">
                {" "}
                Sed tincidunt
              </span>
              mi orci suspendisse in s...
            </p>

            <div className="flex gap-4 mt-6">
              <button className="border border-gray-400 px-5 py-2 rounded text-sm hover:bg-white hover:text-black transition">
                Watch trailer
              </button>

              <button className="bg-red-600 px-6 py-2 rounded text-sm font-semibold hover:bg-red-700 transition">
                ▶ Watch now
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[-200px] w-full h-[400px] z-20 bg-gradient-to-t from-red-900 via-red-900/70 to-transparent">
          <div className="absolute inset-0 bg-gradient-to-t from-red/100 via-red-900/100 to-transparent" />

          <div className="relative px-10 group bg-gradient-to-t from-red/100 via-red-900/100 to-transparent">
            <div className="ml-10">
              <button
                onClick={scrollLeft}
                className="border border-red-300 px-3 py-1 rounded hover:bg-white hover:text-black transition ml-10 mr-5"
              >
                ◀
              </button>
              <button
                onClick={scrollRight}
                className="border border-red-300 px-3 py-1 rounded hover:bg-white hover:text-black transition"
              >
                ▶
              </button>
            </div>
            <div
              ref={sliderRef}
              className="flex gap-1 overflow-x-auto scroll-smooth pb-10 scrollbar-hide w-full mt-20"
            >
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center gap-6 mt-50 text-white ">
        <button
          className="px-6 py-2 rounded bg-black hover:bg-white hover:text-black transition"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Prev
        </button>

        <span className="text-sm">{page}</span>

        <button
          className="px-6 py-2 rounded bg-black hover:bg-white hover:text-black transition"
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>

      {/* ================= TRENDING MOVIES ================= */}
      <div className="px-10 mt-5 mb-10">
        <h2 className="text-white text-lg font-semibold mb-6 ml-16">
          Trending Movie Near You
        </h2>

        <div className="flex gap-7 ml-16 overflow-x-auto scrollbar-hide">
          {trendingMovies.map((movie) => (
            <div
              key={movie.imdbID}
              className="min-w-[260px] h-[150px] rounded-xl overflow-hidden bg-black/40 hover:scale-105 transition"
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x200"
                }
                alt={movie.Title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <footer className="w-full h-[50px] bg-gradient-to-t from-black via-black/80 to-transparent" />
    </div>
  );
}
