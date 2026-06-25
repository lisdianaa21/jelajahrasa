import { useParams, Link } from "react-router-dom";
import foods from "../data/foods";

function Detail() {
  const { id } = useParams();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  const relatedFoods = foods
    .filter((item) => item.id !== food.id)
    .slice(0, 4);

  if (!food) {
    return (
      <h1 className="text-center mt-20">
        Makanan tidak ditemukan
      </h1>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-10">

      <Link
        to="/"
        className="text-orange-500"
      >
        ← Kembali
      </Link>

      <img
        src={food.gambar}
        alt={food.nama}
        className="w-full h-[450px] object-cover rounded-2xl mt-5"
      />

      <h1 className="text-5xl font-bold mt-8">
        {food.nama}
      </h1>

      <p className="text-gray-500 mt-3">
        📍 {food.daerah}
      </p>

      <div className="flex gap-6 mt-5 flex-wrap">

  <div className="bg-orange-100 px-4 py-2 rounded-lg">
    ⭐ {food.rating}
  </div>

  <div className="bg-blue-100 px-4 py-2 rounded-lg">
    ⏱️ {food.waktuMasak}
  </div>

  <div className="bg-red-100 px-4 py-2 rounded-lg">
    🌶️ {food.pedas}
  </div>

</div>

      <h2 className="text-2xl font-bold mt-8">
        Deskripsi
      </h2>

      <p className="mt-3">
        {food.deskripsi}
      </p>

      <h2 className="text-2xl font-bold mt-8">
        Bahan
      </h2>

      <ul className="list-disc ml-6 mt-3">
        {food.bahan?.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>

      <ol className="list-decimal ml-6 mt-3">
        {food.caraMembuat?.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ol>

      <h2 className="text-2xl font-bold mt-8">
  Cara Membuat
</h2>

<ol className="list-decimal ml-6 mt-3">
  {food.caraMembuat?.map((item, index) => (
    <li key={index}>
      {item}
    </li>
  ))}
</ol>

{/* RELATED FOOD */}
<h2 className="text-3xl font-bold mt-16 mb-6">
  Makanan Terkait
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {relatedFoods.map((item) => (
    <Link
      key={item.id}
      to={`/makanan/${item.id}`}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 duration-300"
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

export default Detail;