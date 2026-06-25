import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  console.log("Navbar darkMode =", darkMode);

  return (
<nav
  className={`fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-4 md:px-8 lg:px-10 py-4 md:py-5 transition-all duration-300 ${
    scrolled
      ? "backdrop-blur-md bg-black/40 shadow-lg"
      : "bg-transparent"
  } $}
    darkMode ? "text-white" : "text-black"
  
  }`}
>
      <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold">
        🍜 JelajahRasa
      </h1>

      <ul className="hidden lg:flex gap-6 lg:gap-8 font-medium">

        <li>
          <a href="/">
            Beranda
          </a>
        </li>

        <li>
          <a href="#kuliner">
            Kuliner
          </a>
        </li>

        <li>
          <Link to="/about">Tentang</Link>
        </li>
        
        <li>
         <Link to="/favorite">
          ❤️ Favorit
      </Link>
    </li>

    <li>
      <button
        type="button"
        onClick={() => {
          console.log("DARK CLICK");
          setDarkMode((prev) => !prev);
        }}
        className="bg-white text-black px-3 md:px-4 py-2 rounded-lg text-sm md:text-base"
      >
        {darkMode ? "🌙 Dark" : "☀️ Light"}
      </button>
    </li>

      </ul>

      <button 
        onClick={() => setMenuOpen(!menuOpen)}
        className="lg:hidden text-3xl"
      >
        ☰
      </button>

      {menuOpen && (
        <div 
          className={`absolute top-full left-0 w-full p-5 flex flex-col gap-4 lg:hidden ${
            darkMode
              ? "bg-gray-800 text-white"
              : "bg-white text-black"
          }`}
        >
          <div className="flex flex-col gap-4">

            <a href="/">Beranda</a>

            <a href="#kuliner">Kuliner</a>

            <Link 
              to="/about"
              className="hover:text-orange-400 transition"
            >
              Tentang</Link>

            <Link 
              to="/favorite"
              className="hover:text-orange-400 transition"
              >
                ❤️ Favorit</Link>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="bg-orange-500 text-white py-2 rounded-lg"
            >
              {darkMode ? "🌙 Dark" : "☀️ Light"}
            </button>

          </div>
        </div>
      )}

    </nav>
  );
}

export default Navbar;