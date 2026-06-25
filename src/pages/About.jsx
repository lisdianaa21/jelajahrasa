import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Tentang JelajahRasa
          </h1>

          <p className="text-xl leading-8">
            Menjelajahi kekayaan kuliner Indonesia dari
            Sabang sampai Merauke.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">
          Apa itu JelajahRasa?
        </h2>

        <p className="text-gray-600 leading-8 text-lg">
          JelajahRasa adalah website edukasi kuliner
          Indonesia yang bertujuan memperkenalkan
          makanan khas dari seluruh provinsi di Indonesia.
          Pengguna dapat menjelajahi berbagai makanan,
          mengetahui daerah asal, bahan utama,
          cara pembuatan, serta fakta unik dari
          setiap kuliner nusantara.
        </p>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Statistik Website
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <h3 className="text-5xl font-bold text-orange-500">
                150+
              </h3>
              <p className="mt-2">Makanan Khas</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <h3 className="text-5xl font-bold text-orange-500">
                39
              </h3>
              <p className="mt-2">Provinsi</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <h3 className="text-5xl font-bold text-orange-500">
                7
              </h3>
              <p className="mt-2">Wilayah Besar</p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;