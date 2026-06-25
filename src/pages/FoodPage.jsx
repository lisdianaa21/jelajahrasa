import { useParams } from "react-router-dom";
import foods from "../data/foods";

function FoodPage() {
  const { id } = useParams();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  const relatedFoods = foods
    .filter(
      (item) =>
      item.daerah === food.daerah &&
      item.id !== food.id
    )
    .slice(0, 4);

  if (!food) {
    return <h1>Makanan tidak ditemukan</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">

      <img
        src={food.gambar}
        alt={food.nama}
        className="w-full h-[450px] object-cover rounded-3xl"
      />

      <h1 className="text-5xl font-bold mt-8">
        {food.nama}
      </h1>

      <p className="mt-3 text-xl text-gray-500">
        {food.daerah}
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-5 rounded-2xl shadow">
          ⭐ Rating: {food.rating}
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          ⏱ {food.waktuMasak}
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          🌶 {food.pedas}
        </div>

      </div>

      <h2 className="text-3xl font-bold mt-10">
        Deskripsi
      </h2>

      <p className="mt-4 text-gray-600 leading-8">
        {food.deskripsi}
      </p>

      <h2 className="text-3xl font-bold mt-10">
        Bahan
      </h2>

      <ul className="list-disc ml-8 mt-4">
        {food.bahan.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2 className="text-3xl font-bold mt-10">
        Cara Membuat
      </h2>

      <ol className="list-decimal ml-8 mt-4">
        {food.caraMembuat.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>

      <h2 className="text-3xl font-bold mt-10">
        Fakta Unik
      </h2>

      <p className="mt-4 text-gray-600">
        {food.fakta}
      </p>

      <h2 className="text-3xl font-bold mt-16 mb-6">
  Makanan Terkait
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {relatedFoods.map((item) => (
    <Link
      key={item.id}
      to={`/makanan/${item.id}`}
      className="bg-white rounded-2xl shadow overflow-hidden hover:scale-105 duration-300"
    >
      <img
        src={item.gambar}
        alt={item.nama}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg">
          {item.nama}
        </h3>

        <p className="text-gray-500 text-sm">
          {item.daerah}
        </p>
      </div>
    </Link>
  ))}
</div>

    </div>
  );
}

export default FoodPage;