import { Link } from "react-router-dom";

function ProvinceCard({ province, darkMode }) {
  return (
    <Link to={`/provinsi/${province.slug}`}>
      <div 
        className={`rounded-2xl overflow-hidden shadow-lg ${
          darkMode
            ? "bg-gray-700 text-white"
            : "bg-white"
        }`}
      >

        <img
          src={province.gambar}
          alt={province.nama}
          className="w-full h-48 sm:h-56 md:h-64 object-cover"
        />

        <div className="p-4">
          <h3 className="text-lg sm:text-xl md:text-2xl font bold">
            {province.nama}
          </h3>

          <p className="text-gray-500 mt-2">
            Ibu Kota: {province.ibuKota}
          </p>
        </div>

      </div>
    </Link>
  );
}

export default ProvinceCard;