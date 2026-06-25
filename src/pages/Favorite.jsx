import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import foods from "../data/foods";

function Favorite() {
  const favoriteIds =
    JSON.parse(localStorage.getItem("favorites")) || [];

  const favoriteFoods = foods.filter((food) =>
    favoriteIds.includes(food.id)
  );

  return (
    <> 
        <Navbar />

    <div className="max-w-6xl mx-auto pt-32 px-6">

      <h1 className="text-5xl font-bold mb-8">
        ❤️ Makanan Favorit
      </h1>

      {favoriteFoods.length === 0 ? (
        <div className="text-center py-20">
            <h2 className="text-3xl font-bold mb-3">
                 😢 Belum Ada Favorit
            </h2>

            <p className="text-grey-500">
                Tambahkan makanan favoritmu dari halaman kuliner.
            </p>
        </div>

      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>

      )}

    </div>

    <footer />
      </>
  );
}

export default Favorite;