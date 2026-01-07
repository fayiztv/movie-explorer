export default function Navbar({ query, setQuery }) {
  return (
    <nav className="flex items-center justify-between px-10 py-5 absolute top-0 w-screen z-50">
      {/* Left */}
      <div className="flex items-center gap-2">
        <span className="bg-red-600 text-xs px-2 py-1 rounded">NEW</span>
        <span className="text-sm text-white">MOVIE</span>
      </div>

      {/* Center Menu */}
      <ul className="flex gap-8 text-sm text-gray-300">
        <li className="text-white border-b-2 border-red-500 pb-1">New Movie</li>
        <li>Genre</li>
        <li>Country</li>
        <li>Movie</li>
        <li>TV Series</li>
      </ul>

      {/* Right Search */}
      <div className="w-[320px]">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies, series, shows..."
          className="
            w-full
            bg-black/80
            backdrop-blur
            border border-gray-700
            px-6 py-3
            rounded-full
            text-white
            text-sm
            outline-none
            focus:border-red-500
          "
        />
      </div>
    </nav>
  );
}
