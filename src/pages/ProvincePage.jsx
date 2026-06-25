import { useParams } from "react-router-dom";
import provinces from "../data/provinces";
import foods from "../data/foods";
import FoodCard from "../components/FoodCard";

function ProvincePage() {
const { slug } = useParams();

const province = provinces.find(
(item) => item.slug === slug
);

if (!province) {
return ( <div className="text-center py-20"> <h1 className="text-4xl font-bold">
Provinsi tidak ditemukan 😢 </h1> </div>
);
}

const provinceFoods = foods.filter(
(food) => food.daerah === province.nama
);

return ( <div className="max-w-6xl mx-auto px-6 py-10">

```
  <img
    src={province.gambar}
    alt={province.nama}
    className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
  />

  <h1 className="text-5xl font-bold mt-8">
    {province.nama}
  </h1>

  <p className="text-gray-500 mt-2">
    {provinceFoods.length} makanan khas
  </p>

  <p className="text-2xl mt-4">
    <span className="font-semibold">
      Ibu Kota:
    </span>{" "}
    {province.ibuKota}
  </p>

  <p className="mt-6 text-lg text-gray-700 leading-8">
    {province.deskripsi}
  </p>

  <h2 className="text-3xl font-bold mt-12 mb-6">
    Makanan Khas Provinsi Ini
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {provinceFoods.map((food) => (
      <FoodCard
        key={food.id}
        food={food}
      />
    ))}
  </div>

</div>

);
}

export default ProvincePage;
