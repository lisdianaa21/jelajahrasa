import rendang from "../assets/images/foods/rendang.jpg";
import pempek from "../assets/images/foods/pempek.jpg";
import gudeg from "../assets/images/foods/gudeg.jpg";
import rawon from "../assets/images/foods/rawon.jpg";
import papeda from "../assets/images/foods/papeda.jpg";
import mieAceh from "../assets/images/foods/mie-aceh.jpg";
import sotoBetawi from "../assets/images/foods/soto-betawi.jpg";
import cotoMakassar from "../assets/images/foods/coto-makassar.jpg";
import ayamBetutu from "../assets/images/foods/ayam-betutu.jpg";
import bikaAmbon from "../assets/images/foods/bika-ambon.jpg";

const foods = [
  {
    id: 1,
    nama: "Rendang",
    daerah: "Sumatra Barat",
    wilayah: "Sumatra",
    slug: "sumatra-barat",
    gambar: rendang,
    rating: 4.9,
    waktuMasak: "4 Jam",
    pedas: "Sedang",
    fakta: "Pernah dinobatkan sebagai salah satu makanan terenak di dunia.",
    deskripsi: "Rendang adalah makanan khas Minangkabau berbahan dasar daging sapi yang dimasak lama dengan santan dan rempah-rempah.",
    bahan: [
      "Daging sapi",
      "Santan",
      "Cabai",
      "Bawang merah",
      "Bawang putih",
      "Lengkuas",
      "Serai"
    ],
    caraMembuat: [
      "Haluskan bumbu.",
      "Tumis hingga harum.",
      "Masukkan santan dan daging.",
      "Masak dengan api kecil.",
      "Aduk hingga kuah mengering."
    ]
  },

  {
    id: 2,
    nama: "Pempek",
    daerah: "Palembang",
    wilayah: "Sumatra",
    slug: "sumatra-selatan",
    gambar: pempek,
    rating: 4.8,
    waktuMasak: "1 Jam",
    pedas: "Tidak Pedas",
    fakta: "Pempek biasanya disajikan dengan kuah cuko yang asam dan pedas.",
    deskripsi: "Pempek adalah makanan khas Palembang yang dibuat dari ikan dan tepung sagu.",
    bahan: [
      "Ikan tenggiri",
      "Tepung sagu",
      "Telur",
      "Garam",
      "Air"
    ],
    caraMembuat: [
      "Campur ikan dan bumbu.",
      "Tambahkan tepung sagu.",
      "Bentuk adonan.",
      "Rebus hingga matang.",
      "Sajikan dengan cuko."
    ]
  },

  {
    id: 3,
    nama: "Gudeg",
    daerah: "Yogyakarta",
    wilayah: "Jawa",
    slug: "di-yogyakarta",
    gambar: gudeg,
    rating: 4.7,
    waktuMasak: "3 Jam",
    pedas: "Tidak Pedas",
    fakta: "Gudeg menggunakan nangka muda sebagai bahan utama.",
    deskripsi: "Gudeg adalah makanan khas Yogyakarta yang bercita rasa manis.",
    bahan: [
      "Nangka muda",
      "Santan",
      "Daun salam",
      "Gula merah",
      "Bawang putih"
    ],
    caraMembuat: [
      "Potong nangka muda.",
      "Masak bersama santan dan bumbu.",
      "Tambahkan gula merah.",
      "Masak hingga empuk.",
      "Sajikan dengan lauk."
    ]
  },

  {
    id: 4,
    nama: "Rawon",
    daerah: "Jawa Timur",
    wilayah: "Jawa",
    slug: "jawa-timur",
    gambar: rawon,
    rating: 4.8,
    waktuMasak: "2 Jam",
    pedas: "Ringan",
    fakta: "Warna hitam rawon berasal dari kluwek.",
    deskripsi: "Rawon adalah sup daging khas Jawa Timur dengan kuah hitam pekat.",
    bahan: [
      "Daging sapi",
      "Kluwek",
      "Bawang merah",
      "Bawang putih",
      "Serai"
    ],
    caraMembuat: [
      "Rebus daging hingga empuk.",
      "Haluskan bumbu.",
      "Tumis bumbu hingga harum.",
      "Campurkan ke kuah.",
      "Masak hingga meresap."
    ]
  },

  {
    id: 5,
    nama: "Papeda",
    daerah: "Papua",
    wilayah: "Papua",
    slug: "papua",
    gambar: papeda,
    rating: 4.6,
    waktuMasak: "45 Menit",
    pedas: "Tidak Pedas",
    fakta: "Papeda dibuat dari sagu dan memiliki tekstur lengket.",
    deskripsi: "Papeda adalah makanan pokok masyarakat Papua dan Maluku.",
    bahan: [
      "Tepung sagu",
      "Air panas",
      "Garam"
    ],
    caraMembuat: [
      "Campurkan sagu dengan air.",
      "Tuang air panas.",
      "Aduk hingga mengental.",
      "Sajikan dengan ikan kuah kuning."
    ]
  },

  {
    id: 6,
    nama: "Mie Aceh",
    daerah: "Aceh",
    wilayah: "Sumatra",
    slug: "sumatra-utara",
    gambar: mieAceh,
    rating: 4.8,
    waktuMasak: "40 Menit",
    pedas: "Pedas",
    fakta: "Mie Aceh terkenal dengan bumbu rempah yang kuat.",
    deskripsi: "Mie khas Aceh yang disajikan dengan kuah atau digoreng.",
    bahan: [
      "Mie kuning",
      "Daging sapi",
      "Cabai",
      "Bawang merah",
      "Bawang putih"
    ],
    caraMembuat: [
      "Tumis bumbu.",
      "Masukkan daging.",
      "Tambahkan mie.",
      "Aduk hingga matang.",
      "Sajikan hangat."
    ]
  },

  {
    id: 7,
    nama: "Soto Betawi",
    daerah: "Jakarta",
    wilayah: "Jawa",
    slug: "jakarta",
    gambar: sotoBetawi,
    rating: 4.7,
    waktuMasak: "2 Jam",
    pedas: "Ringan",
    fakta: "Kuah Soto Betawi menggunakan santan atau susu.",
    deskripsi: "Soto khas Jakarta dengan kuah gurih dan daging sapi.",
    bahan: [
      "Daging sapi",
      "Santan",
      "Kentang",
      "Bawang merah",
      "Bawang putih"
    ],
    caraMembuat: [
      "Rebus daging.",
      "Tumis bumbu.",
      "Masukkan santan.",
      "Campurkan ke kuah.",
      "Sajikan."
    ]
  },

  {
    id: 8,
    nama: "Coto Makassar",
    daerah: "Sulawesi Selatan",
    wilayah: "Sulawesi",
    gambar: cotoMakassar,
    rating: 4.8,
    waktuMasak: "3 Jam",
    pedas: "Ringan",
    fakta: "Coto Makassar menggunakan kacang tanah dalam kuahnya.",
    deskripsi: "Makanan khas Makassar berupa sup daging dengan kuah kaya rempah.",
    bahan: [
      "Daging sapi",
      "Kacang tanah",
      "Bawang merah",
      "Bawang putih",
      "Ketumbar"
    ],
    caraMembuat: [
      "Rebus daging.",
      "Haluskan bumbu.",
      "Masak bersama kacang.",
      "Campurkan ke kuah.",
      "Sajikan."
    ]
  },

  {
    id: 9,
    nama: "Ayam Betutu",
    daerah: "Bali",
    wilayah: "Bali",
    gambar: ayamBetutu,
    rating: 4.8,
    waktuMasak: "4 Jam",
    pedas: "Pedas",
    fakta: "Ayam Betutu dimasak dengan bumbu base genep khas Bali.",
    deskripsi: "Ayam khas Bali yang dimasak lama hingga bumbunya meresap.",
    bahan: [
      "Ayam",
      "Cabai",
      "Bawang merah",
      "Bawang putih",
      "Kunyit"
    ],
    caraMembuat: [
      "Haluskan bumbu.",
      "Lumuri ayam.",
      "Diamkan beberapa jam.",
      "Panggang atau kukus.",
      "Sajikan."
    ]
  },

  {
    id: 10,
    nama: "Bika Ambon",
    daerah: "Medan",
    wilayah: "Sumatra",
    gambar: bikaAmbon,
    rating: 4.6,
    waktuMasak: "2 Jam",
    pedas: "Tidak Pedas",
    fakta: "Bika Ambon terkenal dengan teksturnya yang berongga.",
    deskripsi: "Kue khas Medan dengan rasa manis dan aroma pandan.",
    bahan: [
      "Tepung tapioka",
      "Telur",
      "Santan",
      "Gula",
      "Daun pandan"
    ],
    caraMembuat: [
      "Campur bahan.",
      "Diamkan adonan.",
      "Tuang ke loyang.",
      "Panggang hingga matang."
    ]
  },
{
  id: 11,
  nama: "Kuah Pliek U",
  daerah: "Aceh",
  wilayah: "Sumatra",
  slug: "aceh",
  gambar: mieAceh,
  rating: 4.7,
  waktuMasak: "2 Jam",
  pedas: "Sedang",
  fakta: "Kuah Pliek U merupakan masakan tradisional Aceh yang menggunakan pliek u atau ampas kelapa fermentasi.",
  deskripsi: "Kuah Pliek U adalah masakan khas Aceh yang berisi berbagai sayuran dan bumbu rempah dengan cita rasa gurih khas.",
  bahan: [
    "Pliek U",
    "Daun melinjo",
    "Kacang panjang",
    "Nangka muda",
    "Cabai",
    "Santan"
  ],
  caraMembuat: [
    "Haluskan bumbu.",
    "Tumis hingga harum.",
    "Masukkan sayuran.",
    "Tambahkan pliek u dan santan.",
    "Masak hingga matang."
  ]
},

{
  id: 12,
  nama: "Ayam Tangkap",
  daerah: "Aceh",
  wilayah: "Sumatra",
  slug: "aceh",
  gambar: mieAceh,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Ayam Tangkap disajikan dengan daun kari dan cabai hijau goreng.",
  deskripsi: "Ayam Tangkap adalah ayam goreng khas Aceh dengan aroma rempah yang kuat.",
  bahan: [
    "Ayam",
    "Bawang putih",
    "Daun kari",
    "Cabai hijau",
    "Ketumbar"
  ],
  caraMembuat: [
    "Lumuri ayam dengan bumbu.",
    "Diamkan 30 menit.",
    "Goreng ayam hingga matang.",
    "Goreng daun kari dan cabai.",
    "Sajikan bersama ayam."
  ]
},

{
  id: 13,
  nama: "Sie Reuboh",
  daerah: "Aceh",
  wilayah: "Sumatra",
  slug: "aceh",
  gambar: mieAceh,
  rating: 4.7,
  waktuMasak: "2 Jam",
  pedas: "Sedang",
  fakta: "Sie Reuboh dimasak menggunakan cuka aren sehingga tahan lama.",
  deskripsi: "Sie Reuboh adalah olahan daging sapi khas Aceh dengan rasa asam gurih.",
  bahan: [
    "Daging sapi",
    "Cabai",
    "Bawang merah",
    "Cuka aren",
    "Kunyit"
  ],
  caraMembuat: [
    "Potong daging.",
    "Campur dengan bumbu.",
    "Tambahkan cuka aren.",
    "Masak hingga empuk.",
    "Sajikan hangat."
  ]
},

{
  id: 14,
  nama: "Eungkot Keumamah",
  daerah: "Aceh",
  wilayah: "Sumatra",
  slug: "aceh",
  gambar: mieAceh,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Dikenal sebagai ikan kayu karena teksturnya yang keras setelah dikeringkan.",
  deskripsi: "Eungkot Keumamah adalah ikan tongkol kering yang dimasak dengan bumbu pedas khas Aceh.",
  bahan: [
    "Ikan tongkol kering",
    "Cabai",
    "Bawang merah",
    "Tomat",
    "Daun kari"
  ],
  caraMembuat: [
    "Rendam ikan.",
    "Tumis bumbu.",
    "Masukkan ikan.",
    "Tambahkan sedikit air.",
    "Masak hingga meresap."
  ]
},

{
  id: 15,
  nama: "Timphan",
  daerah: "Aceh",
  wilayah: "Sumatra",
  slug: "aceh",
  gambar: mieAceh,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Timphan sering disajikan saat hari raya dan acara adat Aceh.",
  deskripsi: "Timphan adalah kue tradisional Aceh berbahan pisang dan tepung ketan.",
  bahan: [
    "Pisang",
    "Tepung ketan",
    "Kelapa",
    "Gula",
    "Daun pisang"
  ],
  caraMembuat: [
    "Haluskan pisang.",
    "Campur dengan tepung.",
    "Isi dengan kelapa manis.",
    "Bungkus daun pisang.",
    "Kukus hingga matang."
  ]
},

{
  id: 16,
  nama: "Arsik",
  daerah: "Sumatra Utara",
  wilayah: "Sumatra",
  slug: "sumatra-utara",
  gambar: bikaAmbon,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Sedang",
  fakta: "Arsik biasanya menggunakan ikan mas sebagai bahan utama.",
  deskripsi: "Arsik adalah masakan khas Batak dengan bumbu andaliman yang unik.",
  bahan: [
    "Ikan mas",
    "Andaliman",
    "Kunyit",
    "Bawang merah",
    "Lengkuas"
  ],
  caraMembuat: [
    "Bersihkan ikan.",
    "Haluskan bumbu.",
    "Susun ikan dan bumbu.",
    "Masak perlahan.",
    "Sajikan."
  ]
},

{
  id: 17,
  nama: "Saksang",
  daerah: "Sumatra Utara",
  wilayah: "Sumatra",
  slug: "sumatra-utara",
  gambar: bikaAmbon,
  rating: 4.7,
  waktuMasak: "3 Jam",
  pedas: "Pedas",
  fakta: "Saksang merupakan hidangan adat masyarakat Batak.",
  deskripsi: "Saksang adalah olahan daging berbumbu khas Batak dengan rasa rempah yang kuat.",
  bahan: [
    "Daging",
    "Andaliman",
    "Cabai",
    "Bawang merah",
    "Bawang putih"
  ],
  caraMembuat: [
    "Potong daging.",
    "Tumis bumbu.",
    "Masukkan daging.",
    "Masak hingga empuk.",
    "Sajikan hangat."
  ]
},

{
  id: 18,
  nama: "Naniura",
  daerah: "Sumatra Utara",
  wilayah: "Sumatra",
  slug: "sumatra-utara",
  gambar: bikaAmbon,
  rating: 4.8,
  waktuMasak: "30 Menit",
  pedas: "Sedang",
  fakta: "Naniura sering disebut sashimi khas Batak.",
  deskripsi: "Naniura adalah ikan mentah yang dimarinasi dengan bumbu dan jeruk khas Batak.",
  bahan: [
    "Ikan mas",
    "Jeruk jungga",
    "Andaliman",
    "Cabai",
    "Bawang merah"
  ],
  caraMembuat: [
    "Bersihkan ikan.",
    "Lumuri jeruk.",
    "Tambahkan bumbu.",
    "Diamkan hingga meresap.",
    "Sajikan."
  ]
},

{
  id: 19,
  nama: "Dali Ni Horbo",
  daerah: "Sumatra Utara",
  wilayah: "Sumatra",
  slug: "sumatra-utara",
  gambar: bikaAmbon,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dali Ni Horbo dibuat dari susu kerbau yang menggumpal seperti keju.",
  deskripsi: "Makanan tradisional Batak berbahan susu kerbau dengan tekstur lembut.",
  bahan: [
    "Susu kerbau",
    "Garam",
    "Air perasan nanas"
  ],
  caraMembuat: [
    "Panaskan susu.",
    "Tambahkan penggumpal alami.",
    "Aduk perlahan.",
    "Diamkan hingga menggumpal.",
    "Sajikan."
  ]
},

{
  id: 20,
  nama: "Ombus-Ombus",
  daerah: "Sumatra Utara",
  wilayah: "Sumatra",
  slug: "sumatra-utara",
  gambar: bikaAmbon,
  rating: 4.5,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Nama Ombus-Ombus berasal dari cara memakannya yang harus ditiup karena panas.",
  deskripsi: "Kue tradisional Batak berbahan tepung beras dengan isi gula merah.",
  bahan: [
    "Tepung beras",
    "Gula merah",
    "Kelapa parut",
    "Garam"
  ],
  caraMembuat: [
    "Campur tepung.",
    "Isi dengan gula merah.",
    "Bungkus daun pisang.",
    "Kukus hingga matang.",
    "Sajikan hangat."
  ]
},
{
  id: 21,
  nama: "Kue Padamaran",
  daerah: "Jambi",
  wilayah: "Sumatra",
  slug: "jambi",
  gambar: rendang,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kue Padamaran biasanya disajikan saat bulan Ramadan.",
  deskripsi: "Kue tradisional Jambi berbahan tepung beras dan santan dengan rasa manis gurih.",
  bahan: [
    "Tepung beras",
    "Santan",
    "Daun pandan",
    "Gula",
    "Garam"
  ],
  caraMembuat: [
    "Campur bahan.",
    "Masak hingga mengental.",
    "Tuang ke cetakan.",
    "Kukus hingga matang.",
    "Sajikan."
  ]
},

{
  id: 22,
  nama: "Tempoyak",
  daerah: "Jambi",
  wilayah: "Sumatra",
  slug: "jambi",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Pedas",
  fakta: "Tempoyak dibuat dari durian yang difermentasi.",
  deskripsi: "Makanan khas Jambi dengan cita rasa asam khas hasil fermentasi durian.",
  bahan: [
    "Durian fermentasi",
    "Cabai",
    "Ikan patin",
    "Bawang merah",
    "Garam"
  ],
  caraMembuat: [
    "Tumis bumbu.",
    "Masukkan ikan.",
    "Tambahkan tempoyak.",
    "Masak hingga matang.",
    "Sajikan."
  ]
},

{
  id: 23,
  nama: "Gulai Tepek Ikan",
  daerah: "Jambi",
  wilayah: "Sumatra",
  slug: "jambi",
  gambar: rendang,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Terbuat dari ikan yang dicampur tepung lalu dimasak gulai.",
  deskripsi: "Makanan khas Jambi dengan kuah gulai santan yang gurih.",
  bahan: [
    "Ikan",
    "Tepung sagu",
    "Santan",
    "Cabai",
    "Bawang merah"
  ],
  caraMembuat: [
    "Bentuk adonan ikan.",
    "Rebus hingga matang.",
    "Masak gulai.",
    "Masukkan tepek ikan.",
    "Sajikan."
  ]
},

{
  id: 24,
  nama: "Nasi Gemuk",
  daerah: "Jambi",
  wilayah: "Sumatra",
  slug: "jambi",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Sering disebut nasi uduk khas Jambi.",
  deskripsi: "Nasi santan khas Jambi yang disajikan dengan berbagai lauk.",
  bahan: [
    "Beras",
    "Santan",
    "Daun salam",
    "Serai",
    "Garam"
  ],
  caraMembuat: [
    "Masak santan dan bumbu.",
    "Masukkan beras.",
    "Aron hingga matang.",
    "Kukus.",
    "Sajikan."
  ]
},

{
  id: 25,
  nama: "Gulai Belacan",
  daerah: "Riau",
  wilayah: "Sumatra",
  slug: "riau",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Menggunakan terasi khas Melayu yang disebut belacan.",
  deskripsi: "Gulai khas Riau dengan aroma udang dan terasi yang kuat.",
  bahan: [
    "Udang",
    "Belacan",
    "Santan",
    "Cabai",
    "Bawang merah"
  ],
  caraMembuat: [
    "Tumis bumbu.",
    "Masukkan udang.",
    "Tambahkan santan.",
    "Masak hingga matang.",
    "Sajikan."
  ]
},

{
  id: 26,
  nama: "Asam Pedas Baung",
  daerah: "Riau",
  wilayah: "Sumatra",
  slug: "riau",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Menggunakan ikan baung yang hidup di sungai.",
  deskripsi: "Masakan khas Riau dengan kuah asam pedas yang segar.",
  bahan: [
    "Ikan baung",
    "Cabai",
    "Asam kandis",
    "Bawang merah",
    "Tomat"
  ],
  caraMembuat: [
    "Rebus bumbu.",
    "Masukkan ikan.",
    "Tambahkan asam kandis.",
    "Masak hingga matang.",
    "Sajikan."
  ]
},

{
  id: 27,
  nama: "Mie Sagu",
  daerah: "Riau",
  wilayah: "Sumatra",
  slug: "riau",
  gambar: rendang,
  rating: 4.5,
  waktuMasak: "45 Menit",
  pedas: "Ringan",
  fakta: "Mie dibuat dari tepung sagu, bukan tepung terigu.",
  deskripsi: "Kuliner khas Kepulauan Meranti yang unik dan sehat.",
  bahan: [
    "Tepung sagu",
    "Tauge",
    "Ikan teri",
    "Daun kucai",
    "Bawang putih"
  ],
  caraMembuat: [
    "Rebus mie sagu.",
    "Tumis bumbu.",
    "Masukkan pelengkap.",
    "Campur mie.",
    "Sajikan."
  ]
},

{
  id: 28,
  nama: "Lopek Bugi",
  daerah: "Riau",
  wilayah: "Sumatra",
  slug: "riau",
  gambar: rendang,
  rating: 4.4,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kue tradisional Melayu yang dibungkus daun pisang.",
  deskripsi: "Kue manis khas Riau berbahan ketan dan santan.",
  bahan: [
    "Tepung ketan",
    "Kelapa",
    "Gula merah",
    "Santan"
  ],
  caraMembuat: [
    "Campur adonan.",
    "Isi gula merah.",
    "Bungkus daun pisang.",
    "Kukus.",
    "Sajikan."
  ]
},

{
  id: 29,
  nama: "Sate Bandeng",
  daerah: "Banten",
  wilayah: "Jawa",
  slug: "banten",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Daging ikan dikeluarkan lalu dimasukkan kembali ke kulitnya.",
  deskripsi: "Makanan khas Banten berbahan ikan bandeng dengan cita rasa gurih.",
  bahan: [
    "Ikan bandeng",
    "Kelapa",
    "Bawang merah",
    "Bawang putih",
    "Ketumbar"
  ],
  caraMembuat: [
    "Pisahkan daging ikan.",
    "Campur bumbu.",
    "Masukkan kembali ke kulit.",
    "Panggang.",
    "Sajikan."
  ]
},

{
  id: 30,
  nama: "Rabeg",
  daerah: "Banten",
  wilayah: "Jawa",
  slug: "banten",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "2 Jam",
  pedas: "Sedang",
  fakta: "Terinspirasi dari masakan Timur Tengah.",
  deskripsi: "Olahan daging kambing khas Banten dengan kuah rempah.",
  bahan: [
    "Daging kambing",
    "Cabai",
    "Bawang merah",
    "Bawang putih",
    "Jahe"
  ],
  caraMembuat: [
    "Rebus daging.",
    "Tumis bumbu.",
    "Campurkan daging.",
    "Masak hingga empuk.",
    "Sajikan."
  ]
},
{
  id: 31,
  nama: "Batagor",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "45 Menit",
  pedas: "Sedang",
  fakta: "Batagor merupakan singkatan dari Bakso Tahu Goreng.",
  deskripsi: "Makanan khas Bandung berupa tahu dan bakso ikan yang digoreng.",
  bahan: [
    "Tahu",
    "Ikan tenggiri",
    "Tepung tapioka",
    "Bawang putih",
    "Kacang tanah"
  ],
  caraMembuat: [
    "Campur adonan ikan.",
    "Isi ke dalam tahu.",
    "Goreng hingga matang.",
    "Buat saus kacang.",
    "Sajikan."
  ]
},

{
  id: 32,
  nama: "Seblak",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rendang,
  rating: 4.9,
  waktuMasak: "30 Menit",
  pedas: "Sangat Pedas",
  fakta: "Seblak terkenal karena rasa pedas dan aroma kencurnya.",
  deskripsi: "Makanan khas Bandung berbahan kerupuk yang direbus dan dimasak pedas.",
  bahan: [
    "Kerupuk",
    "Cabai",
    "Kencur",
    "Telur",
    "Bawang putih"
  ],
  caraMembuat: [
    "Rendam kerupuk.",
    "Haluskan bumbu.",
    "Tumis hingga harum.",
    "Masukkan kerupuk.",
    "Sajikan."
  ]
},

{
  id: 33,
  nama: "Surabi",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rendang,
  rating: 4.6,
  waktuMasak: "40 Menit",
  pedas: "Tidak Pedas",
  fakta: "Surabi tradisional dimasak menggunakan tungku tanah liat.",
  deskripsi: "Kue khas Sunda berbahan tepung beras dan santan.",
  bahan: [
    "Tepung beras",
    "Santan",
    "Kelapa",
    "Gula",
    "Garam"
  ],
  caraMembuat: [
    "Campur bahan.",
    "Diamkan adonan.",
    "Tuang ke cetakan.",
    "Masak hingga matang.",
    "Sajikan."
  ]
},

{
  id: 34,
  nama: "Nasi Tutug Oncom",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Tutug berarti mencampur atau mengaduk dalam bahasa Sunda.",
  deskripsi: "Nasi khas Tasikmalaya yang dicampur oncom bakar.",
  bahan: [
    "Nasi",
    "Oncom",
    "Cabai",
    "Bawang merah",
    "Kencur"
  ],
  caraMembuat: [
    "Bakar oncom.",
    "Haluskan bumbu.",
    "Campur dengan nasi.",
    "Aduk rata.",
    "Sajikan."
  ]
},

{
  id: 35,
  nama: "Lumpia Semarang",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Merupakan perpaduan budaya Tionghoa dan Jawa.",
  deskripsi: "Lumpia khas Semarang berisi rebung dan ayam.",
  bahan: [
    "Kulit lumpia",
    "Rebung",
    "Ayam",
    "Telur",
    "Bawang putih"
  ],
  caraMembuat: [
    "Tumis isian.",
    "Isi kulit lumpia.",
    "Gulung rapi.",
    "Goreng.",
    "Sajikan."
  ]
},

{
  id: 36,
  nama: "Tahu Gimbal",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Ringan",
  fakta: "Gimbal adalah udang goreng tepung berukuran besar.",
  deskripsi: "Makanan khas Semarang dengan tahu dan saus kacang.",
  bahan: [
    "Tahu",
    "Udang",
    "Kol",
    "Kacang tanah",
    "Cabai"
  ],
  caraMembuat: [
    "Goreng tahu.",
    "Buat gimbal udang.",
    "Haluskan saus kacang.",
    "Campurkan.",
    "Sajikan."
  ]
},

{
  id: 37,
  nama: "Gudeg",
  daerah: "Yogyakarta",
  wilayah: "Jawa",
  slug: "yogyakarta",
  gambar: gudeg,
  rating: 4.8,
  waktuMasak: "3 Jam",
  pedas: "Tidak Pedas",
  fakta: "Gudeg dimasak berjam-jam hingga berwarna coklat.",
  deskripsi: "Kuliner khas Yogyakarta berbahan nangka muda.",
  bahan: [
    "Nangka muda",
    "Santan",
    "Gula merah",
    "Daun salam",
    "Lengkuas"
  ],
  caraMembuat: [
    "Potong nangka.",
    "Masak dengan santan.",
    "Tambahkan gula merah.",
    "Masak lama.",
    "Sajikan."
  ]
},

{
  id: 38,
  nama: "Bakpia",
  daerah: "Yogyakarta",
  wilayah: "Jawa",
  slug: "yogyakarta",
  gambar: gudeg,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Bakpia Pathok menjadi oleh-oleh terkenal Yogyakarta.",
  deskripsi: "Kue isi kacang hijau dengan kulit tipis.",
  bahan: [
    "Tepung",
    "Kacang hijau",
    "Gula",
    "Minyak",
    "Air"
  ],
  caraMembuat: [
    "Buat kulit.",
    "Buat isian.",
    "Bentuk bulat.",
    "Panggang.",
    "Sajikan."
  ]
},

{
  id: 39,
  nama: "Pecel Madiun",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "30 Menit",
  pedas: "Sedang",
  fakta: "Saus pecel dibuat dari kacang tanah dan kencur.",
  deskripsi: "Sayuran rebus dengan bumbu kacang khas Madiun.",
  bahan: [
    "Kacang tanah",
    "Bayam",
    "Tauge",
    "Cabai",
    "Kencur"
  ],
  caraMembuat: [
    "Rebus sayuran.",
    "Haluskan bumbu.",
    "Campurkan.",
    "Siram ke sayuran.",
    "Sajikan."
  ]
},

{
  id: 40,
  nama: "Rujak Cingur",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Cingur berarti hidung sapi dalam bahasa Jawa.",
  deskripsi: "Rujak khas Surabaya dengan campuran cingur dan petis.",
  bahan: [
    "Cingur",
    "Sayuran",
    "Petis",
    "Cabai",
    "Kacang tanah"
  ],
  caraMembuat: [
    "Rebus cingur.",
    "Potong bahan.",
    "Haluskan bumbu.",
    "Campurkan semuanya.",
    "Sajikan."
  ]
},
{
  id: 41,
  nama: "Sate Lilit",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Daging sate dililitkan pada batang serai.",
  deskripsi: "Sate khas Bali berbahan ikan atau ayam dengan bumbu rempah.",
  bahan: [
    "Daging ikan",
    "Kelapa parut",
    "Serai",
    "Bawang merah",
    "Cabai"
  ],
  caraMembuat: [
    "Haluskan bumbu.",
    "Campur dengan daging.",
    "Lilitkan pada serai.",
    "Panggang.",
    "Sajikan."
  ]
},

{
  id: 42,
  nama: "Lawar",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Sedang",
  fakta: "Lawar sering hadir dalam upacara adat Bali.",
  deskripsi: "Campuran sayuran, kelapa dan daging berbumbu khas Bali.",
  bahan: [
    "Kelapa parut",
    "Kacang panjang",
    "Daging ayam",
    "Cabai",
    "Bawang merah"
  ],
  caraMembuat: [
    "Rebus sayuran.",
    "Campur bumbu.",
    "Masukkan daging.",
    "Aduk rata.",
    "Sajikan."
  ]
},

{
  id: 43,
  nama: "Nasi Campur Bali",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Setiap daerah di Bali punya versi nasi campur sendiri.",
  deskripsi: "Nasi dengan berbagai lauk khas Bali yang kaya rempah.",
  bahan: [
    "Nasi",
    "Ayam suwir",
    "Sate lilit",
    "Lawar",
    "Sambal matah"
  ],
  caraMembuat: [
    "Siapkan lauk.",
    "Masak nasi.",
    "Susun di piring.",
    "Tambahkan sambal.",
    "Sajikan."
  ]
},

{
  id: 44,
  nama: "Sambal Matah",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "15 Menit",
  pedas: "Pedas",
  fakta: "Matah berarti mentah dalam bahasa Bali.",
  deskripsi: "Sambal khas Bali yang dibuat tanpa dimasak.",
  bahan: [
    "Cabai",
    "Bawang merah",
    "Serai",
    "Daun jeruk",
    "Minyak kelapa"
  ],
  caraMembuat: [
    "Iris semua bahan.",
    "Campur rata.",
    "Siram minyak panas.",
    "Aduk.",
    "Sajikan."
  ]
},

{
  id: 45,
  nama: "Ayam Taliwang",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "1 Jam",
  pedas: "Sangat Pedas",
  fakta: "Berasal dari Pulau Lombok.",
  deskripsi: "Ayam bakar khas Lombok dengan sambal pedas menggigit.",
  bahan: [
    "Ayam",
    "Cabai merah",
    "Bawang putih",
    "Terasi",
    "Tomat"
  ],
  caraMembuat: [
    "Haluskan bumbu.",
    "Lumuri ayam.",
    "Panggang.",
    "Oles bumbu.",
    "Sajikan."
  ]
},

{
  id: 46,
  nama: "Plecing Kangkung",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.8,
  waktuMasak: "30 Menit",
  pedas: "Pedas",
  fakta: "Menggunakan kangkung khas Lombok.",
  deskripsi: "Sayuran rebus dengan sambal tomat pedas.",
  bahan: [
    "Kangkung",
    "Cabai",
    "Tomat",
    "Terasi",
    "Garam"
  ],
  caraMembuat: [
    "Rebus kangkung.",
    "Haluskan sambal.",
    "Campur dengan kangkung.",
    "Aduk rata.",
    "Sajikan."
  ]
},

{
  id: 47,
  nama: "Beberuk Terong",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "20 Menit",
  pedas: "Pedas",
  fakta: "Biasanya menjadi pelengkap Ayam Taliwang.",
  deskripsi: "Salad terong mentah khas Lombok.",
  bahan: [
    "Terong",
    "Cabai",
    "Tomat",
    "Terasi",
    "Jeruk limau"
  ],
  caraMembuat: [
    "Potong terong.",
    "Haluskan sambal.",
    "Campur semua bahan.",
    "Aduk rata.",
    "Sajikan."
  ]
},

{
  id: 48,
  nama: "Se'i Sapi",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: rawon,
  rating: 4.9,
  waktuMasak: "3 Jam",
  pedas: "Sedang",
  fakta: "Dimasak dengan teknik pengasapan tradisional.",
  deskripsi: "Daging asap khas NTT yang memiliki aroma khas.",
  bahan: [
    "Daging sapi",
    "Garam",
    "Lada",
    "Kayu asap"
  ],
  caraMembuat: [
    "Bumbui daging.",
    "Diamkan.",
    "Asapi perlahan.",
    "Potong tipis.",
    "Sajikan."
  ]
},

{
  id: 49,
  nama: "Jagung Bose",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: rawon,
  rating: 4.6,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Merupakan makanan pokok tradisional masyarakat Timor.",
  deskripsi: "Olahan jagung dan kacang-kacangan dengan santan.",
  bahan: [
    "Jagung",
    "Kacang merah",
    "Santan",
    "Garam"
  ],
  caraMembuat: [
    "Rebus jagung.",
    "Masukkan kacang.",
    "Tambahkan santan.",
    "Masak hingga empuk.",
    "Sajikan."
  ]
},

{
  id: 50,
  nama: "Catemak Jagung",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: rawon,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Sering disantap sebagai makanan penutup atau sarapan.",
  deskripsi: "Sup jagung khas NTT yang gurih dan mengenyangkan.",
  bahan: [
    "Jagung",
    "Kacang hijau",
    "Labu",
    "Garam"
  ],
  caraMembuat: [
    "Rebus jagung.",
    "Masukkan bahan lain.",
    "Masak hingga empuk.",
    "Bumbui.",
    "Sajikan."
  ]
},
{
  id: 51,
  nama: "Bubur Pedas",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Meski namanya bubur pedas, rasanya tidak terlalu pedas.",
  deskripsi: "Bubur khas Melayu Kalimantan Barat dengan aneka sayuran dan rempah.",
  bahan: ["Beras","Sayuran","Kelapa","Serai","Daun salam"],
  caraMembuat: ["Sangrai beras.","Masak jadi bubur.","Masukkan sayuran.","Tambahkan bumbu.","Sajikan."]
},

{
  id: 52,
  nama: "Chai Kwe",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rendang,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kuliner Tionghoa yang populer di Pontianak.",
  deskripsi: "Kue kukus berisi sayuran yang gurih.",
  bahan: ["Tepung beras","Kucai","Bawang putih","Minyak"],
  caraMembuat: ["Buat kulit.","Masak isian.","Isi kulit.","Kukus.","Sajikan."]
},

{
  id: 53,
  nama: "Pengkang",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rendang,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Dibungkus daun pisang berbentuk segitiga.",
  deskripsi: "Olahan beras ketan isi udang khas Pontianak.",
  bahan: ["Ketan","Udang","Kelapa","Daun pisang"],
  caraMembuat: ["Siapkan ketan.","Isi udang.","Bungkus.","Panggang.","Sajikan."]
},

{
  id: 54,
  nama: "Sotong Pangkong",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "45 Menit",
  pedas: "Pedas",
  fakta: "Sotong dipukul sebelum dibakar.",
  deskripsi: "Jajanan khas Pontianak berbahan cumi kering.",
  bahan: ["Cumi kering","Sambal","Jeruk nipis"],
  caraMembuat: ["Panggang cumi.","Pukul hingga empuk.","Tambah sambal.","Sajikan."]
},

{
  id: 55,
  nama: "Juhu Singkah",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rendang,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Menggunakan batang rotan muda.",
  deskripsi: "Sayur khas Dayak dengan rasa unik sedikit pahit.",
  bahan: ["Rotan muda","Ikan","Cabai","Bawang"],
  caraMembuat: ["Rebus rotan.","Masukkan bumbu.","Tambah ikan.","Masak matang."]
},

{
  id: 56,
  nama: "Kalumpe",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rendang,
  rating: 4.5,
  waktuMasak: "50 Menit",
  pedas: "Ringan",
  fakta: "Dibuat dari daun singkong tumbuk.",
  deskripsi: "Masakan tradisional Dayak yang gurih.",
  bahan: ["Daun singkong","Kelapa","Bawang"],
  caraMembuat: ["Tumbuk daun.","Masak santan.","Campurkan.","Sajikan."]
},

{
  id: 57,
  nama: "Wadi",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rendang,
  rating: 4.4,
  waktuMasak: "3 Hari",
  pedas: "Sedang",
  fakta: "Ikan fermentasi khas Dayak.",
  deskripsi: "Olahan ikan yang difermentasi dengan beras.",
  bahan: ["Ikan","Garam","Beras sangrai"],
  caraMembuat: ["Lumuri ikan.","Fermentasi.","Goreng.","Sajikan."]
},

{
  id: 58,
  nama: "Soto Banjar",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rendang,
  rating: 4.9,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Menggunakan rempah kayu manis dan cengkeh.",
  deskripsi: "Soto khas Banjar dengan kuah harum.",
  bahan: ["Ayam","Kayu manis","Cengkeh","Bawang"],
  caraMembuat: ["Rebus ayam.","Masak bumbu.","Campur kuah.","Sajikan."]
},

{
  id: 59,
  nama: "Ketupat Kandangan",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Biasanya disajikan dengan ikan haruan.",
  deskripsi: "Ketupat kuah santan khas Kandangan.",
  bahan: ["Ketupat","Ikan haruan","Santan"],
  caraMembuat: ["Masak ikan.","Buat kuah.","Sajikan dengan ketupat."]
},

{
  id: 60,
  nama: "Amparan Tatak",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rendang,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kue tradisional berbahan pisang.",
  deskripsi: "Kue manis khas Banjar.",
  bahan: ["Pisang","Tepung","Santan","Gula"],
  caraMembuat: ["Campur bahan.","Kukus.","Dinginkan.","Sajikan."]
},

{
  id: 61,
  nama: "Nasi Bekepor",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Dulu makanan bangsawan Kutai.",
  deskripsi: "Nasi gurih dengan rempah khas Kutai.",
  bahan: ["Beras","Santan","Rempah"],
  caraMembuat: ["Masak nasi.","Tambah rempah.","Kukus.","Sajikan."]
},

{
  id: 62,
  nama: "Gence Ruan",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rendang,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Menggunakan ikan haruan bakar.",
  deskripsi: "Ikan bakar dengan sambal khas Kutai.",
  bahan: ["Ikan haruan","Cabai","Tomat"],
  caraMembuat: ["Bakar ikan.","Masak sambal.","Siram ke ikan."]
},

{
  id: 63,
  nama: "Ayam Cincane",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rendang,
  rating: 4.9,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Sering disajikan saat acara adat.",
  deskripsi: "Ayam bakar merah khas Samarinda.",
  bahan: ["Ayam","Cabai","Bawang","Kecap"],
  caraMembuat: ["Lumuri ayam.","Panggang.","Oles bumbu.","Sajikan."]
},

{
  id: 64,
  nama: "Kapah",
  daerah: "Kalimantan Utara",
  wilayah: "Kalimantan",
  slug: "kalimantan-utara",
  gambar: rendang,
  rating: 4.4,
  waktuMasak: "45 Menit",
  pedas: "Ringan",
  fakta: "Kerang khas perairan Tarakan.",
  deskripsi: "Hidangan laut populer Kalimantan Utara.",
  bahan: ["Kerang","Bawang","Cabai"],
  caraMembuat: ["Rebus kerang.","Tumis bumbu.","Campur.","Sajikan."]
},

{
  id: 65,
  nama: "Kepiting Soka Tarakan",
  daerah: "Kalimantan Utara",
  wilayah: "Kalimantan",
  slug: "kalimantan-utara",
  gambar: rendang,
  rating: 4.9,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Tarakan terkenal sebagai penghasil kepiting soka.",
  deskripsi: "Kepiting lunak yang digoreng renyah.",
  bahan: ["Kepiting soka","Tepung","Bumbu"],
  caraMembuat: ["Lumuri tepung.","Goreng.","Sajikan."]
},
{
  id: 66,
  nama: "Tinutuan",
  daerah: "Sulawesi Utara",
  wilayah: "Sulawesi",
  slug: "sulawesi-utara",
  gambar: papeda,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Tinutuan dikenal sebagai Bubur Manado.",
  deskripsi: "Bubur khas Manado yang kaya sayuran.",
  bahan: ["Beras","Labu","Bayam","Jagung"],
  caraMembuat: ["Masak beras.","Tambahkan sayuran.","Aduk hingga matang.","Sajikan."]
},

{
  id: 67,
  nama: "Cakalang Fufu",
  daerah: "Sulawesi Utara",
  wilayah: "Sulawesi",
  slug: "sulawesi-utara",
  gambar: papeda,
  rating: 4.8,
  waktuMasak: "3 Jam",
  pedas: "Sedang",
  fakta: "Ikan diasapi hingga tahan lama.",
  deskripsi: "Ikan cakalang asap khas Manado.",
  bahan: ["Ikan cakalang","Garam","Rempah"],
  caraMembuat: ["Bersihkan ikan.","Bumbui.","Asapi.","Sajikan."]
},

{
  id: 68,
  nama: "Paniki",
  daerah: "Sulawesi Utara",
  wilayah: "Sulawesi",
  slug: "sulawesi-utara",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "2 Jam",
  pedas: "Pedas",
  fakta: "Paniki merupakan kuliner tradisional Minahasa.",
  deskripsi: "Masakan khas dengan bumbu rempah kuat.",
  bahan: ["Daging","Cabai","Jahe","Bawang"],
  caraMembuat: ["Potong bahan.","Tumis bumbu.","Masak hingga empuk.","Sajikan."]
},

{
  id: 69,
  nama: "Brenebon",
  daerah: "Sulawesi Utara",
  wilayah: "Sulawesi",
  slug: "sulawesi-utara",
  gambar: papeda,
  rating: 4.6,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Nama Brenebon berasal dari bahasa Belanda.",
  deskripsi: "Sup kacang merah khas Manado.",
  bahan: ["Kacang merah","Daging sapi","Bawang"],
  caraMembuat: ["Rebus kacang.","Masukkan daging.","Bumbui.","Sajikan."]
},

{
  id: 70,
  nama: "Milu Siram",
  daerah: "Sulawesi Utara",
  wilayah: "Sulawesi",
  slug: "sulawesi-utara",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Terbuat dari jagung manis.",
  deskripsi: "Bubur jagung khas Sulawesi Utara.",
  bahan: ["Jagung","Santan","Garam"],
  caraMembuat: ["Rebus jagung.","Tambahkan santan.","Masak hingga kental."]
},

{
  id: 71,
  nama: "Kapurung",
  daerah: "Sulawesi Selatan",
  wilayah: "Sulawesi",
  slug: "sulawesi-selatan",
  gambar: cotoMakassar,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Terbuat dari sagu yang dibulatkan.",
  deskripsi: "Makanan khas Luwu berbahan dasar sagu.",
  bahan: ["Sagu","Ikan","Sayuran"],
  caraMembuat: ["Masak sagu.","Campur kuah.","Sajikan."]
},

{
  id: 72,
  nama: "Pallubasa",
  daerah: "Sulawesi Selatan",
  wilayah: "Sulawesi",
  slug: "sulawesi-selatan",
  gambar: cotoMakassar,
  rating: 4.9,
  waktuMasak: "3 Jam",
  pedas: "Sedang",
  fakta: "Mirip Coto Makassar namun lebih gurih.",
  deskripsi: "Sup daging khas Makassar.",
  bahan: ["Daging sapi","Kelapa sangrai","Rempah"],
  caraMembuat: ["Rebus daging.","Masak bumbu.","Campurkan.","Sajikan."]
},

{
  id: 73,
  nama: "Konro",
  daerah: "Sulawesi Selatan",
  wilayah: "Sulawesi",
  slug: "sulawesi-selatan",
  gambar: cotoMakassar,
  rating: 4.9,
  waktuMasak: "3 Jam",
  pedas: "Ringan",
  fakta: "Menggunakan iga sapi sebagai bahan utama.",
  deskripsi: "Sup iga khas Makassar.",
  bahan: ["Iga sapi","Kluwek","Rempah"],
  caraMembuat: ["Rebus iga.","Masukkan bumbu.","Masak hingga empuk."]
},

{
  id: 74,
  nama: "Barongko",
  daerah: "Sulawesi Selatan",
  wilayah: "Sulawesi",
  slug: "sulawesi-selatan",
  gambar: cotoMakassar,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dulu makanan favorit bangsawan Bugis.",
  deskripsi: "Kue pisang kukus khas Bugis.",
  bahan: ["Pisang","Telur","Santan"],
  caraMembuat: ["Haluskan pisang.","Campur bahan.","Kukus."]
},

{
  id: 75,
  nama: "Sop Saudara",
  daerah: "Sulawesi Selatan",
  wilayah: "Sulawesi",
  slug: "sulawesi-selatan",
  gambar: cotoMakassar,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Berasal dari Pangkep.",
  deskripsi: "Sup daging dengan kuah gurih khas.",
  bahan: ["Daging sapi","Kentang","Rempah"],
  caraMembuat: ["Rebus daging.","Masak kuah.","Campur.","Sajikan."]
},

{
  id: 76,
  nama: "Kaledo",
  daerah: "Sulawesi Tengah",
  wilayah: "Sulawesi",
  slug: "sulawesi-tengah",
  gambar: cotoMakassar,
  rating: 4.8,
  waktuMasak: "3 Jam",
  pedas: "Sedang",
  fakta: "Singkatan dari Kaki Lembu Donggala.",
  deskripsi: "Sup kaki sapi khas Palu.",
  bahan: ["Kaki sapi","Cabai","Asam"],
  caraMembuat: ["Rebus kaki sapi.","Masukkan bumbu.","Sajikan."]
},

{
  id: 77,
  nama: "Uta Dada",
  daerah: "Sulawesi Tengah",
  wilayah: "Sulawesi",
  slug: "sulawesi-tengah",
  gambar: cotoMakassar,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Masakan ayam khas Kaili.",
  deskripsi: "Ayam berbumbu pedas khas Sulawesi Tengah.",
  bahan: ["Ayam","Cabai","Bawang"],
  caraMembuat: ["Masak ayam.","Tambahkan bumbu.","Sajikan."]
},

{
  id: 78,
  nama: "Lapa-Lapa",
  daerah: "Sulawesi Tenggara",
  wilayah: "Sulawesi",
  slug: "sulawesi-tenggara",
  gambar: cotoMakassar,
  rating: 4.5,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Sering disajikan saat Lebaran.",
  deskripsi: "Olahan beras mirip ketupat.",
  bahan: ["Beras","Santan","Garam"],
  caraMembuat: ["Masak beras.","Bungkus.","Rebus.","Sajikan."]
},

{
  id: 79,
  nama: "Sinonggi",
  daerah: "Sulawesi Tenggara",
  wilayah: "Sulawesi",
  slug: "sulawesi-tenggara",
  gambar: papeda,
  rating: 4.6,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Mirip Papeda dari Papua.",
  deskripsi: "Makanan pokok berbahan sagu.",
  bahan: ["Sagu","Air"],
  caraMembuat: ["Larutkan sagu.","Tuang air panas.","Aduk hingga kental."]
},

{
  id: 80,
  nama: "Kabuto",
  daerah: "Sulawesi Tenggara",
  wilayah: "Sulawesi",
  slug: "sulawesi-tenggara",
  gambar: papeda,
  rating: 4.4,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dibuat dari singkong yang dikeringkan.",
  deskripsi: "Makanan tradisional masyarakat Buton.",
  bahan: ["Singkong","Kelapa"],
  caraMembuat: ["Keringkan singkong.","Kukus.","Campur kelapa.","Sajikan."]
},
{
  id: 81,
  nama: "Ikan Kuah Kuning",
  daerah: "Maluku",
  wilayah: "Maluku",
  slug: "maluku",
  gambar: papeda,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Sering disajikan bersama papeda.",
  deskripsi: "Masakan ikan dengan kuah kuning kaya rempah khas Maluku.",
  bahan: ["Ikan","Kunyit","Serai","Jeruk nipis"],
  caraMembuat: ["Bersihkan ikan.","Rebus bumbu.","Masukkan ikan.","Masak hingga matang."]
},

{
  id: 82,
  nama: "Gohu Ikan",
  daerah: "Maluku Utara",
  wilayah: "Maluku",
  slug: "maluku-utara",
  gambar: papeda,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Pedas",
  fakta: "Sering disebut sashimi khas Ternate.",
  deskripsi: "Ikan mentah segar yang dicampur rempah dan jeruk.",
  bahan: ["Ikan tuna","Cabai","Bawang","Jeruk"],
  caraMembuat: ["Potong ikan.","Campur bumbu.","Tambahkan jeruk.","Sajikan."]
},

{
  id: 83,
  nama: "Kasbi Komplet",
  daerah: "Maluku",
  wilayah: "Maluku",
  slug: "maluku",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kasbi adalah sebutan singkong di Maluku.",
  deskripsi: "Hidangan berbahan singkong yang disajikan dengan lauk.",
  bahan: ["Singkong","Kelapa","Ikan"],
  caraMembuat: ["Rebus singkong.","Siapkan lauk.","Sajikan bersama."]
},

{
  id: 84,
  nama: "Sagu Lempeng",
  daerah: "Maluku",
  wilayah: "Maluku",
  slug: "maluku",
  gambar: papeda,
  rating: 4.4,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Makanan pokok masyarakat Maluku.",
  deskripsi: "Kue kering berbahan dasar sagu.",
  bahan: ["Sagu","Air","Garam"],
  caraMembuat: ["Campur bahan.","Cetak.","Panggang hingga matang."]
},

{
  id: 85,
  nama: "Halua Kenari",
  daerah: "Maluku",
  wilayah: "Maluku",
  slug: "maluku",
  gambar: papeda,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Terbuat dari kacang kenari khas Maluku.",
  deskripsi: "Camilan manis tradisional Maluku.",
  bahan: ["Kenari","Gula","Air"],
  caraMembuat: ["Masak gula.","Masukkan kenari.","Dinginkan."]
},

{
  id: 86,
  nama: "Papeda Kuah Kuning",
  daerah: "Papua",
  wilayah: "Papua",
  slug: "papua",
  gambar: papeda,
  rating: 4.9,
  waktuMasak: "45 Menit",
  pedas: "Sedang",
  fakta: "Menjadi makanan pokok masyarakat Papua.",
  deskripsi: "Papeda disajikan dengan ikan kuah kuning.",
  bahan: ["Sagu","Ikan","Kunyit"],
  caraMembuat: ["Buat papeda.","Masak kuah ikan.","Sajikan bersama."]
},

{
  id: 87,
  nama: "Ikan Bakar Manokwari",
  daerah: "Papua Barat",
  wilayah: "Papua",
  slug: "papua-barat",
  gambar: papeda,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Terkenal dengan sambal mentahnya.",
  deskripsi: "Ikan bakar khas Papua Barat.",
  bahan: ["Ikan","Cabai","Bawang","Jeruk"],
  caraMembuat: ["Bakar ikan.","Buat sambal.","Siram ke ikan."]
},

{
  id: 88,
  nama: "Udang Selingkuh",
  daerah: "Papua",
  wilayah: "Papua",
  slug: "papua",
  gambar: papeda,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Namanya berasal dari bentuk mirip udang dan kepiting.",
  deskripsi: "Udang air tawar berukuran besar khas Papua.",
  bahan: ["Udang","Bawang","Cabai"],
  caraMembuat: ["Bersihkan udang.","Masak bumbu.","Tumis hingga matang."]
},

{
  id: 89,
  nama: "Aunu Senebre",
  daerah: "Papua",
  wilayah: "Papua",
  slug: "papua",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "40 Menit",
  pedas: "Ringan",
  fakta: "Menggunakan ikan teri dan daun talas.",
  deskripsi: "Kuliner tradisional khas Papua.",
  bahan: ["Ikan teri","Daun talas","Kelapa"],
  caraMembuat: ["Campur bahan.","Kukus hingga matang."]
},

{
  id: 90,
  nama: "Sate Ulat Sagu",
  daerah: "Papua",
  wilayah: "Papua",
  slug: "papua",
  gambar: papeda,
  rating: 4.3,
  waktuMasak: "30 Menit",
  pedas: "Tidak Pedas",
  fakta: "Menjadi sumber protein masyarakat Papua.",
  deskripsi: "Ulat sagu yang dibakar seperti sate.",
  bahan: ["Ulat sagu","Garam"],
  caraMembuat: ["Tusuk ulat.","Bakar hingga matang."]
},

{
  id: 91,
  nama: "Kue Bagea",
  daerah: "Maluku Utara",
  wilayah: "Maluku",
  slug: "maluku-utara",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kue khas berbahan sagu.",
  deskripsi: "Kue tradisional yang renyah dan manis.",
  bahan: ["Sagu","Gula","Kayu manis"],
  caraMembuat: ["Campur bahan.","Panggang.","Sajikan."]
},

{
  id: 92,
  nama: "Nasi Jaha",
  daerah: "Maluku Utara",
  wilayah: "Maluku",
  slug: "maluku-utara",
  gambar: papeda,
  rating: 4.6,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dimasak dalam bambu seperti lemang.",
  deskripsi: "Nasi ketan khas Maluku Utara.",
  bahan: ["Ketan","Santan","Garam"],
  caraMembuat: ["Masukkan ke bambu.","Bakar hingga matang."]
},

{
  id: 93,
  nama: "Kohu-Kohu",
  daerah: "Maluku",
  wilayah: "Maluku",
  slug: "maluku",
  gambar: papeda,
  rating: 4.5,
  waktuMasak: "20 Menit",
  pedas: "Sedang",
  fakta: "Mirip urap dari Jawa.",
  deskripsi: "Salad khas Maluku berbahan sayur dan kelapa.",
  bahan: ["Tauge","Kelapa","Cabai"],
  caraMembuat: ["Campur bahan.","Bumbui.","Sajikan."]
},

{
  id: 94,
  nama: "Martabak Sagu",
  daerah: "Papua Barat Daya",
  wilayah: "Papua",
  slug: "papua-barat-daya",
  gambar: papeda,
  rating: 4.4,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Menggunakan tepung sagu sebagai bahan utama.",
  deskripsi: "Martabak tradisional khas Papua.",
  bahan: ["Sagu","Telur","Gula"],
  caraMembuat: ["Campur bahan.","Masak di teflon.","Sajikan."]
},

{
  id: 95,
  nama: "Petatas Bakar",
  daerah: "Papua Pegunungan",
  wilayah: "Papua",
  slug: "papua-pegunungan",
  gambar: papeda,
  rating: 4.4,
  waktuMasak: "30 Menit",
  pedas: "Tidak Pedas",
  fakta: "Petatas adalah ubi jalar dalam bahasa Papua.",
  deskripsi: "Ubi bakar yang menjadi makanan pokok masyarakat pegunungan Papua.",
  bahan: ["Ubi jalar"],
  caraMembuat: ["Bakar ubi.","Kupas.","Sajikan hangat."]
},
{
  id: 96,
  nama: "Ayam Taliwang",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "1 Jam",
  pedas: "Pedas",
  fakta: "Kuliner paling terkenal dari Lombok.",
  deskripsi: "Ayam bakar dengan bumbu pedas khas Lombok.",
  bahan: ["Ayam","Cabai","Bawang","Terasi"],
  caraMembuat: ["Buat bumbu.","Lumuri ayam.","Bakar hingga matang."]
},

{
  id: 97,
  nama: "Plecing Kangkung",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Pedas",
  fakta: "Biasanya menjadi pendamping Ayam Taliwang.",
  deskripsi: "Kangkung rebus dengan sambal khas Lombok.",
  bahan: ["Kangkung","Cabai","Tomat"],
  caraMembuat: ["Rebus kangkung.","Buat sambal.","Campur dan sajikan."]
},

{
  id: 98,
  nama: "Sate Rembiga",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.8,
  waktuMasak: "45 Menit",
  pedas: "Pedas",
  fakta: "Berasal dari daerah Rembiga di Mataram.",
  deskripsi: "Sate sapi berbumbu pedas manis.",
  bahan: ["Daging sapi","Cabai","Gula merah"],
  caraMembuat: ["Marinasi daging.","Tusuk sate.","Bakar."]
},

{
  id: 99,
  nama: "Beberuk Terong",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.6,
  waktuMasak: "20 Menit",
  pedas: "Pedas",
  fakta: "Disajikan mentah seperti lalapan.",
  deskripsi: "Terong segar dengan sambal khas Lombok.",
  bahan: ["Terong","Cabai","Tomat"],
  caraMembuat: ["Potong terong.","Campur sambal.","Sajikan."]
},

{
  id: 100,
  nama: "Ares",
  daerah: "Nusa Tenggara Barat",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-barat",
  gambar: ayamBetutu,
  rating: 4.5,
  waktuMasak: "2 Jam",
  pedas: "Sedang",
  fakta: "Terbuat dari batang pisang muda.",
  deskripsi: "Masakan tradisional masyarakat Sasak.",
  bahan: ["Batang pisang","Santan","Rempah"],
  caraMembuat: ["Potong batang pisang.","Masak santan.","Tambahkan bumbu."]
},

{
  id: 101,
  nama: "Se'i Sapi",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "4 Jam",
  pedas: "Sedang",
  fakta: "Daging diasapi menggunakan kayu khusus.",
  deskripsi: "Daging asap khas Kupang.",
  bahan: ["Daging sapi","Garam","Rempah"],
  caraMembuat: ["Bumbui daging.","Asapi hingga matang."]
},

{
  id: 102,
  nama: "Jagung Bose",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Makanan pokok masyarakat Timor.",
  deskripsi: "Jagung yang dimasak bersama kacang dan santan.",
  bahan: ["Jagung","Kacang","Santan"],
  caraMembuat: ["Rebus jagung.","Masukkan kacang.","Tambahkan santan."]
},

{
  id: 103,
  nama: "Catemak Jagung",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: ayamBetutu,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Sup jagung khas NTT.",
  deskripsi: "Hidangan berkuah berbahan jagung.",
  bahan: ["Jagung","Kacang","Labu"],
  caraMembuat: ["Rebus semua bahan.","Masak hingga empuk."]
},

{
  id: 104,
  nama: "Kolo",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: ayamBetutu,
  rating: 4.5,
  waktuMasak: "2 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dimasak dalam bambu.",
  deskripsi: "Nasi bambu khas Flores.",
  bahan: ["Beras","Santan"],
  caraMembuat: ["Masukkan ke bambu.","Bakar hingga matang."]
},

{
  id: 105,
  nama: "Rumpu Rampe",
  daerah: "Nusa Tenggara Timur",
  wilayah: "Nusa Tenggara",
  slug: "nusa-tenggara-timur",
  gambar: ayamBetutu,
  rating: 4.6,
  waktuMasak: "40 Menit",
  pedas: "Sedang",
  fakta: "Terdiri dari campuran berbagai sayuran.",
  deskripsi: "Tumis sayuran khas NTT.",
  bahan: ["Daun pepaya","Bunga pepaya","Cabai"],
  caraMembuat: ["Rebus sayur.","Tumis bumbu.","Campurkan."]
},

{
  id: 106,
  nama: "Lawar",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Sering disajikan saat upacara adat Bali.",
  deskripsi: "Campuran sayur, kelapa, dan daging cincang.",
  bahan: ["Kelapa","Daging","Bumbu Bali"],
  caraMembuat: ["Campur bahan.","Aduk rata.","Sajikan."]
},

{
  id: 107,
  nama: "Sate Lilit",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.9,
  waktuMasak: "45 Menit",
  pedas: "Sedang",
  fakta: "Daging dililitkan pada batang serai.",
  deskripsi: "Sate khas Bali dengan bumbu rempah.",
  bahan: ["Ikan","Kelapa","Serai"],
  caraMembuat: ["Haluskan bahan.","Lilitkan ke serai.","Bakar."]
},

{
  id: 108,
  nama: "Nasi Jinggo",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Sedang",
  fakta: "Porsi kecil dan murah.",
  deskripsi: "Nasi bungkus khas Bali.",
  bahan: ["Nasi","Ayam","Sambal"],
  caraMembuat: ["Siapkan lauk.","Bungkus dengan daun."]
},

{
  id: 109,
  nama: "Tum Ayam",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Dikukus dalam daun pisang.",
  deskripsi: "Pepes ayam khas Bali.",
  bahan: ["Ayam","Daun pisang","Bumbu Bali"],
  caraMembuat: ["Campur bahan.","Bungkus.","Kukus."]
},

{
  id: 110,
  nama: "Serombotan",
  daerah: "Bali",
  wilayah: "Bali",
  slug: "bali",
  gambar: ayamBetutu,
  rating: 4.5,
  waktuMasak: "40 Menit",
  pedas: "Sedang",
  fakta: "Berasal dari Klungkung.",
  deskripsi: "Salad sayuran khas Bali dengan sambal kacang.",
  bahan: ["Sayuran","Kelapa","Kacang"],
  caraMembuat: ["Rebus sayuran.","Buat sambal.","Campurkan."]
},
{
  id: 111,
  nama: "Soto Banjar",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Menggunakan rempah kayu manis dan cengkih.",
  deskripsi: "Soto khas Banjar dengan kuah bening gurih.",
  bahan: ["Ayam","Kayu manis","Cengkih"],
  caraMembuat: ["Rebus ayam.","Masak bumbu.","Campurkan."]
},

{
  id: 112,
  nama: "Ketupat Kandangan",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Biasanya disajikan dengan ikan haruan.",
  deskripsi: "Ketupat berkuah santan khas Kandangan.",
  bahan: ["Ketupat","Ikan","Santan"],
  caraMembuat: ["Masak kuah.","Sajikan dengan ketupat."]
},

{
  id: 113,
  nama: "Nasi Kuning Banjar",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rawon,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Sering hadir dalam acara adat.",
  deskripsi: "Nasi kuning khas Banjar.",
  bahan: ["Beras","Kunyit","Santan"],
  caraMembuat: ["Masak beras dengan santan dan kunyit."]
},

{
  id: 114,
  nama: "Gangan Humbut",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rawon,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Menggunakan umbut kelapa.",
  deskripsi: "Sayur tradisional khas Banjar.",
  bahan: ["Umbut kelapa","Santan"],
  caraMembuat: ["Rebus bahan hingga matang."]
},

{
  id: 115,
  nama: "Manday",
  daerah: "Kalimantan Selatan",
  wilayah: "Kalimantan",
  slug: "kalimantan-selatan",
  gambar: rawon,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Ringan",
  fakta: "Terbuat dari kulit cempedak.",
  deskripsi: "Fermentasi kulit cempedak khas Banjar.",
  bahan: ["Kulit cempedak","Garam"],
  caraMembuat: ["Fermentasi lalu goreng."]
},

{
  id: 116,
  nama: "Pengkang",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rawon,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Dibungkus daun pisang.",
  deskripsi: "Ketan isi ebi khas Pontianak.",
  bahan: ["Ketan","Ebi"],
  caraMembuat: ["Isi ketan.","Bungkus.","Panggang."]
},

{
  id: 117,
  nama: "Bubur Pedas",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Meski namanya pedas, rasanya tidak terlalu pedas.",
  deskripsi: "Bubur kaya rempah khas Sambas.",
  bahan: ["Beras","Sayuran","Rempah"],
  caraMembuat: ["Masak bubur.","Tambahkan sayuran."]
},

{
  id: 118,
  nama: "Chai Kue",
  daerah: "Kalimantan Barat",
  wilayah: "Kalimantan",
  slug: "kalimantan-barat",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Dipengaruhi budaya Tionghoa.",
  deskripsi: "Kue kukus isi sayuran.",
  bahan: ["Tepung","Sayuran"],
  caraMembuat: ["Isi adonan.","Kukus."]
},

{
  id: 119,
  nama: "Juhu Singkah",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rawon,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Masakan khas Dayak.",
  deskripsi: "Sayur rotan muda khas Kalimantan.",
  bahan: ["Rotan muda","Ikan"],
  caraMembuat: ["Rebus bersama bumbu."]
},

{
  id: 120,
  nama: "Wadi",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rawon,
  rating: 4.5,
  waktuMasak: "3 Hari",
  pedas: "Ringan",
  fakta: "Ikan fermentasi khas Dayak.",
  deskripsi: "Olahan ikan fermentasi tradisional.",
  bahan: ["Ikan","Garam"],
  caraMembuat: ["Fermentasi lalu masak."]
},

{
  id: 121,
  nama: "Kalumpe",
  daerah: "Kalimantan Tengah",
  wilayah: "Kalimantan",
  slug: "kalimantan-tengah",
  gambar: rawon,
  rating: 4.4,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Menggunakan daun singkong.",
  deskripsi: "Sayuran khas Dayak.",
  bahan: ["Daun singkong","Kelapa"],
  caraMembuat: ["Rebus lalu campur kelapa."]
},

{
  id: 122,
  nama: "Cincin",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rawon,
  rating: 4.4,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kue tradisional berbentuk cincin.",
  deskripsi: "Kue manis khas Kalimantan.",
  bahan: ["Tepung","Gula"],
  caraMembuat: ["Bentuk cincin.","Goreng."]
},

{
  id: 123,
  nama: "Kenta",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rawon,
  rating: 4.5,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Olahan beras tradisional.",
  deskripsi: "Makanan khas masyarakat Kutai.",
  bahan: ["Beras","Kelapa"],
  caraMembuat: ["Masak hingga matang."]
},

{
  id: 124,
  nama: "Lempok Durian",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "3 Jam",
  pedas: "Tidak Pedas",
  fakta: "Mirip dodol durian.",
  deskripsi: "Manisan durian khas Kalimantan.",
  bahan: ["Durian","Gula"],
  caraMembuat: ["Masak hingga mengental."]
},

{
  id: 125,
  nama: "Amplang",
  daerah: "Kalimantan Timur",
  wilayah: "Kalimantan",
  slug: "kalimantan-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kerupuk ikan khas Samarinda.",
  deskripsi: "Camilan renyah berbahan ikan.",
  bahan: ["Ikan","Tepung"],
  caraMembuat: ["Buat adonan.","Goreng."]
},

{
  id: 126,
  nama: "Tahu Gejrot",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "20 Menit",
  pedas: "Sedang",
  fakta: "Berasal dari Cirebon.",
  deskripsi: "Tahu goreng dengan kuah gula dan cabai.",
  bahan: ["Tahu","Cabai","Gula merah"],
  caraMembuat: ["Goreng tahu.","Siram kuah."]
},

{
  id: 127,
  nama: "Empal Gentong",
  daerah: "Jawa Barat",
  wilayah: "Jawa",
  slug: "jawa-barat",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Dimasak dalam gentong tanah liat.",
  deskripsi: "Gulai daging khas Cirebon.",
  bahan: ["Daging","Santan"],
  caraMembuat: ["Rebus daging.","Masak bumbu."]
},

{
  id: 128,
  nama: "Nasi Liwet Solo",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: gudeg,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Kuliner ikonik Kota Solo.",
  deskripsi: "Nasi gurih dengan santan dan lauk.",
  bahan: ["Beras","Santan","Ayam"],
  caraMembuat: ["Masak nasi santan.","Sajikan."]
},

{
  id: 129,
  nama: "Garang Asem",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: gudeg,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Menggunakan belimbing wuluh.",
  deskripsi: "Ayam kukus berkuah segar.",
  bahan: ["Ayam","Belimbing wuluh"],
  caraMembuat: ["Bungkus.","Kukus."]
},

{
  id: 130,
  nama: "Mendoan",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: gudeg,
  rating: 4.8,
  waktuMasak: "15 Menit",
  pedas: "Tidak Pedas",
  fakta: "Khas Banyumas.",
  deskripsi: "Tempe goreng setengah matang.",
  bahan: ["Tempe","Tepung"],
  caraMembuat: ["Celup adonan.","Goreng sebentar."]
},
{
  id: 131,
  nama: "Sate Klathak",
  daerah: "Yogyakarta",
  wilayah: "Jawa",
  slug: "yogyakarta",
  gambar: gudeg,
  rating: 4.8,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Ditusuk menggunakan jeruji besi.",
  deskripsi: "Sate kambing khas Bantul.",
  bahan: ["Daging kambing","Garam"],
  caraMembuat: ["Tusuk daging.","Bakar hingga matang."]
},

{
  id: 132,
  nama: "Bakmi Jawa",
  daerah: "Yogyakarta",
  wilayah: "Jawa",
  slug: "yogyakarta",
  gambar: gudeg,
  rating: 4.8,
  waktuMasak: "30 Menit",
  pedas: "Tidak Pedas",
  fakta: "Dimasak menggunakan anglo tradisional.",
  deskripsi: "Mie goreng atau kuah khas Jawa.",
  bahan: ["Mie","Ayam","Telur"],
  caraMembuat: ["Tumis bumbu.","Masukkan mie."]
},

{
  id: 133,
  nama: "Sego Tempong",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Pedas",
  fakta: "Tempong berarti tampar karena pedasnya.",
  deskripsi: "Nasi dengan sambal super pedas khas Banyuwangi.",
  bahan: ["Nasi","Sayur","Sambal"],
  caraMembuat: ["Siapkan lauk.","Sajikan dengan sambal."]
},

{
  id: 134,
  nama: "Pecel Madiun",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "20 Menit",
  pedas: "Sedang",
  fakta: "Terkenal dengan sambal kacangnya.",
  deskripsi: "Sayuran rebus dengan saus kacang.",
  bahan: ["Sayuran","Kacang"],
  caraMembuat: ["Rebus sayur.","Siram saus kacang."]
},

{
  id: 135,
  nama: "Rujak Cingur",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "30 Menit",
  pedas: "Sedang",
  fakta: "Menggunakan cingur atau hidung sapi.",
  deskripsi: "Rujak khas Surabaya.",
  bahan: ["Cingur","Sayuran","Petis"],
  caraMembuat: ["Campur semua bahan."]
},

{
  id: 136,
  nama: "Lontong Balap",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Ringan",
  fakta: "Kuliner legendaris Surabaya.",
  deskripsi: "Lontong dengan kuah dan tauge.",
  bahan: ["Lontong","Tauge","Tahu"],
  caraMembuat: ["Susun bahan.","Siram kuah."]
},

{
  id: 137,
  nama: "Tahu Campur",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "40 Menit",
  pedas: "Ringan",
  fakta: "Menggunakan petis khas Jawa Timur.",
  deskripsi: "Perpaduan tahu, mie, dan kuah gurih.",
  bahan: ["Tahu","Mie","Petis"],
  caraMembuat: ["Siapkan bahan.","Siram kuah."]
},

{
  id: 138,
  nama: "Soto Lamongan",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.8,
  waktuMasak: "2 Jam",
  pedas: "Ringan",
  fakta: "Memiliki taburan koya khas.",
  deskripsi: "Soto ayam khas Lamongan.",
  bahan: ["Ayam","Koya"],
  caraMembuat: ["Masak kuah.","Tambahkan koya."]
},

{
  id: 139,
  nama: "Nasi Krawu",
  daerah: "Jawa Timur",
  wilayah: "Jawa",
  slug: "jawa-timur",
  gambar: rawon,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Berasal dari Gresik.",
  deskripsi: "Nasi dengan suwiran daging dan sambal.",
  bahan: ["Nasi","Daging","Sambal"],
  caraMembuat: ["Siapkan lauk.","Sajikan."]
},

{
  id: 140,
  nama: "Wingko Babat",
  daerah: "Jawa Tengah",
  wilayah: "Jawa",
  slug: "jawa-tengah",
  gambar: gudeg,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Tidak Pedas",
  fakta: "Terbuat dari kelapa muda.",
  deskripsi: "Kue tradisional manis.",
  bahan: ["Kelapa","Tepung ketan","Gula"],
  caraMembuat: ["Campur bahan.","Panggang."]
},

{
  id: 141,
  nama: "Gulai Belacan",
  daerah: "Riau",
  wilayah: "Sumatra",
  slug: "riau",
  gambar: rendang,
  rating: 4.7,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Menggunakan terasi khas Melayu.",
  deskripsi: "Gulai seafood khas Riau.",
  bahan: ["Udang","Belacan"],
  caraMembuat: ["Masak bumbu.","Tambahkan udang."]
},

{
  id: 142,
  nama: "Mie Bangka",
  daerah: "Bangka Belitung",
  wilayah: "Sumatra",
  slug: "bangka-belitung",
  gambar: pempek,
  rating: 4.8,
  waktuMasak: "30 Menit",
  pedas: "Tidak Pedas",
  fakta: "Salah satu kuliner paling terkenal dari Bangka.",
  deskripsi: "Mie dengan kuah kaldu ikan.",
  bahan: ["Mie","Ikan"],
  caraMembuat: ["Rebus mie.","Sajikan dengan kuah."]
},

{
  id: 143,
  nama: "Otak-Otak Bangka",
  daerah: "Bangka Belitung",
  wilayah: "Sumatra",
  slug: "bangka-belitung",
  gambar: pempek,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Dibungkus daun pisang.",
  deskripsi: "Olahan ikan bakar khas Bangka.",
  bahan: ["Ikan","Tepung"],
  caraMembuat: ["Campur adonan.","Bungkus.","Bakar."]
},

{
  id: 144,
  nama: "Lempah Kuning",
  daerah: "Bangka Belitung",
  wilayah: "Sumatra",
  slug: "bangka-belitung",
  gambar: pempek,
  rating: 4.8,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Menggunakan kunyit sebagai bumbu utama.",
  deskripsi: "Sup ikan khas Bangka.",
  bahan: ["Ikan","Kunyit"],
  caraMembuat: ["Masak kuah.","Masukkan ikan."]
},

{
  id: 145,
  nama: "Laksa Batam",
  daerah: "Kepulauan Riau",
  wilayah: "Sumatra",
  slug: "kepulauan-riau",
  gambar: pempek,
  rating: 4.7,
  waktuMasak: "45 Menit",
  pedas: "Sedang",
  fakta: "Dipengaruhi budaya Melayu.",
  deskripsi: "Laksa berkuah santan khas Batam.",
  bahan: ["Mie","Santan"],
  caraMembuat: ["Masak kuah.","Sajikan dengan mie."]
},

{
  id: 146,
  nama: "Gonggong",
  daerah: "Kepulauan Riau",
  wilayah: "Sumatra",
  slug: "kepulauan-riau",
  gambar: pempek,
  rating: 4.6,
  waktuMasak: "30 Menit",
  pedas: "Tidak Pedas",
  fakta: "Siput laut khas Kepulauan Riau.",
  deskripsi: "Seafood populer di Tanjungpinang.",
  bahan: ["Gonggong","Air"],
  caraMembuat: ["Rebus hingga matang."]
},

{
  id: 147,
  nama: "Binte Biluhuta",
  daerah: "Gorontalo",
  wilayah: "Sulawesi",
  slug: "gorontalo",
  gambar: cotoMakassar,
  rating: 4.8,
  waktuMasak: "45 Menit",
  pedas: "Ringan",
  fakta: "Dikenal sebagai milu siram.",
  deskripsi: "Sup jagung khas Gorontalo.",
  bahan: ["Jagung","Udang"],
  caraMembuat: ["Rebus bahan hingga matang."]
},

{
  id: 148,
  nama: "Ilabulo",
  daerah: "Gorontalo",
  wilayah: "Sulawesi",
  slug: "gorontalo",
  gambar: cotoMakassar,
  rating: 4.6,
  waktuMasak: "1 Jam",
  pedas: "Sedang",
  fakta: "Dibungkus daun pisang.",
  deskripsi: "Olahan sagu dan ayam khas Gorontalo.",
  bahan: ["Sagu","Ayam"],
  caraMembuat: ["Campur bahan.","Kukus."]
},

{
  id: 149,
  nama: "Tili Aya",
  daerah: "Gorontalo",
  wilayah: "Sulawesi",
  slug: "gorontalo",
  gambar: cotoMakassar,
  rating: 4.5,
  waktuMasak: "45 Menit",
  pedas: "Tidak Pedas",
  fakta: "Mirip puding telur.",
  deskripsi: "Makanan penutup tradisional Gorontalo.",
  bahan: ["Telur","Gula"],
  caraMembuat: ["Campur bahan.","Kukus."]
},

{
  id: 150,
  nama: "Milu Siram",
  daerah: "Gorontalo",
  wilayah: "Sulawesi",
  slug: "gorontalo",
  gambar: cotoMakassar,
  rating: 4.7,
  waktuMasak: "40 Menit",
  pedas: "Ringan",
  fakta: "Nama lain dari Binte Biluhuta.",
  deskripsi: "Sup jagung segar khas Gorontalo.",
  bahan: ["Jagung","Ikan"],
  caraMembuat: ["Rebus semua bahan.","Sajikan hangat."]
},
];

export default foods;