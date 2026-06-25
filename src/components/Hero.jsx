import hero from "../assets/images/foods/hero-indonesia.png";

function Hero() {
  return (
    <section
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-balck/20"></div>

      <div className="relative z-10 h-full flex items-center px-6 md:px-10 lg:px-12">
        <div className="max-w-xl pt-24 md:pt-20 text-white">

          <p className="text-orange-400 text-xl ms:taxt-2xl md:text-3xl mb-3">
            Jelajahi
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-bold leading-tight">
            KULINER
            <br />
            NUSANTARA
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl">
            Temukan cita rasa khas Indonesia dari
            Sabang sampai Merauke.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">

            <a
              href="#kuliner"
              className="bg-orange-500 px-6 py-3 rounded-xl text-center hover:bg-orange-600 hover:scale-105 transition-all duration-300"
            >
              Lihat Kuliner
            </a>

            <a
              href="#provinsi"
              className="border px-6 py-3 rounded-xl text-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
            >
              Jelajahi Provinsi
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;