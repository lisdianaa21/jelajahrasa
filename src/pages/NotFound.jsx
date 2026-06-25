import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6">

      <h1 className="text-8xl font-bold text-orange-500">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Halaman Tidak Ditemukan
      </h2>

      <p className="text-gray-500 mt-4 text-center">
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>

      <Link
        to="/"
        className="mt-8 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600"
      >
        Kembali ke Beranda
      </Link>

    </div>
  );
}

export default NotFound;