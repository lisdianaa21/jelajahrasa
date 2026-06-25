import AOS from "aos";
import "aos/dist/aos.css";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FoodCard from "../components/FoodCard";
import foods from "../data/foods";
import Footer from "../components/Footer";
import provinces from "../data/provinces";
import ProvinceCard from "../components/ProvinceCard";
import Aos from "aos";

function Home() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("Semua");
  const [visible, setVisible] = useState(12);
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
);

useEffect(() => {
  localStorage.setItem(
    "darkMode",
    JSON.stringify(darkMode)
  );
}, [darkMode]);

useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
  });
}, []);

console.log("Home render, darkMode =", darkMode)

  const totalFavorites =
    JSON.parse(localStorage.getItem("favorites"))?.length || 0;

  const filteredFoods = foods.filter((food) => {
    const cocokNama = food.nama
      .toLowerCase()
      .includes(search.toLowerCase());

    const cocokDaerah =
      region === "Semua" ||
      food.wilayah === region;

    return cocokNama && cocokDaerah;
  });

  return (
    <div
      className={
        darkMode
          ? "bg-gray-900 text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }
    >

      <Navbar 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <Hero />

      {/* SECTION KULINER */}
      <section
        id="kuliner"
        className={`py-4 px-4 md:px-8 lg:px-10 ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-gray-100"
        }`}  
      >

        <div className="w-full max-w-xl mx-auto mb-5">
          <input
            type="text"
            placeholder="Cari makanan nusantara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full p-4 rounded-xl border shadow ${
              darkMode
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black border-gray-300"
            }`}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            "Semua",
            "Sumatra",
            "Jawa",
            "Bali",
            "Sulawesi",
            "Papua",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setRegion(item)}
              className={`px-5 py-2 rounded-full transition ${
                region === item
                  ? "bg-orange-500 text-white"
                  : darkMode
                  ? "bg-gray-700 text-white border border-gray-600"
                  : "bg-white border"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          <div className={`rounded-2xl p-6 text-center shadow ${
            darkMode
              ? "bg-gray-700 text-white"
              : "bg-white"
            }`}
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-orange-500">
              {foods.length}
            </h3>
            <p>Kuliner Nusantara</p>
          </div>

          <div className={`rounded-2xl p-6 text-center shadow ${
            darkMode
              ? "bg-gray-700 text-white"
              : "bg-white"
            }`}
          >
            <h3 className="text-4xl font-bold text-orange-500">
              {provinces.length}
            </h3>
            <p>Provinsi</p>
          </div>

          <div className={`rounded-2xl p-6 text-center shadow ${
            darkMode
              ? "bg-gray-700 text-white"
              : "bg-white"
            }`}
          >
            <h3 className="text-4xl font-bold text-orange-500">
              {[...new Set(foods.map((food) => food.wilayah))]
                .length}
            </h3>
            <p>Wilayah</p>
          </div>

          <div className={`rounded-2xl p-6 text-center shadow ${
            darkMode 
              ? "bg-gray-700 text-white"
              : "bg-white"
            }`}
          >
            <h3 className="text-4xl font-extrabold text-orange-500">
              {totalFavorites}
            </h3>
            <p className="font-medium">
            Favorit ❤️
            </p>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-2">
          Kuliner Populer Nusantara
        </h2>

        <p 
          className={`text-center text-gray-500 mb-8 ${
            darkMode
              ? "text-gray-300"
              : "text-gray=500"
            }`}
          >

          Menampilkan {filteredFoods.length} dari {foods.length} makanan
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFoods.slice(0, visible).map((food) => (
            <div key={food.id} data-aos="fade-up">
              <FoodCard
                food={food}
                darkMode={darkMode}
              />
            </div>
          ))}
        </div>

        {visible < filteredFoods.length && (
          <div className="flex justify-center mt-16">
            <button
              onClick={() => setVisible(visible + 12)}
              className="bg-orange-500 text-white px-8 py-3 rounded-xl hover:bg-orange-600 transition"
            >
              Lihat Lebih Banyak
            </button>
          </div>
        )}

        {filteredFoods.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold">
              😢 Tidak Ditemukan
            </h3>

            <p className="text-gray-500 mt-2">
              Coba kata kunci lain
            </p>
          </div>
        )}
      </section>

      {/* SECTION PROVINSI */}
      <section
        id="provinsi"
        className={`py-16 px-4 md:px-10 ${
          darkMode
            ? "bg-gray-900 text-white"
            : "bg-white"
        }`}
      >
        <h2 className="text-4xl font-bold text-center mb-10">
          Jelajahi Provinsi
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {provinces.map((province) => (
          <div data-aos="zoom-in">
            <ProvinceCard
              key={province.id}
              province={province}
              darkMode={darkMode}
            />
          </div>
          ))}

        </div>
      </section>

      {/* TENTANG */}
      <section
        id="tentang"
        className={`py-20 px-10 ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-white"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Tentang JelajahRasa
          </h2>

          <p className={`text-lg leading-8 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
          >
            JelajahRasa adalah website yang memperkenalkan
            berbagai makanan khas Indonesia dari Sabang sampai
            Merauke. Pengguna dapat menjelajahi kuliner, 
            Mengetahui asal daerah, membaca deskripsi,
            serta mempelajari bahan dan cara pembuatannya.
          </p>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;