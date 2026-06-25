import { Link } from "react-router-dom";
import { useState } from "react";

function FoodCard({ food, darkMode }) {

  const [favorite, setFavorite] = useState(() => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    return favorites.includes(food.id);
  });

  const toggleFavorite = () => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    let updateFavorites;

    if (favorite) {
      updateFavorites = favorites.filter(
        (id) => id !== food.id
      );
    } else {
      updateFavorites = [...favorites, food.id];
    }

  localStorage.setItem(
    "favorites",
    JSON.stringify(updateFavorites)
  );

  setFavorite(!favorite);
};

  return (
    <Link to={`/makanan/${food.id}`}>

      <div 
        className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
          darkMode
            ? "bg-gray-700"
            : "bg-white"
        }`}
      >

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite();
          }}
          className="absolute top-3 right-3 z-10 text-3xl"
        >
          {favorite ? "❤️" : "🤍"}
        </button>

        <div className="overflow-hidden">
          <img
            src={food.gambar}
            alt={food.nama}
            className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>

        <div className="p-4">
          <h3 
            className={
              darkMode
                ? "text-2xl font-bold text-white"
                : "text-2xl font-bold text-black"
            }
          >
            {food.nama}
          </h3>

          <p 
            className={
              darkMode
                ? "text-gray-300"
                : "text-gray-500"
            }
          >
            {food.daerah}
          </p>
        </div>

      </div>

    </Link>
  );
}

export default FoodCard;