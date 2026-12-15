const lessons = [
  {
    id: "pecahan",
    subject: "matematika",
    grade: "4",
    icon: "🍕",
    label: "MATEMATIKA",
    title: "Pecahan itu bagian dari sesuatu",
    tagline: "Pizza, potongan, dan angka yang kelihatan rumit.",
    time: "3 menit",
    level: "Mulai dari sini",
    intro: "Pernah bagi pizza bareng teman? Selamat, kamu sudah pernah pakai pecahan.",
    story: "Satu pizza dipotong jadi 4 bagian sama besar. Kamu makan 3 potong. Berarti kamu makan tiga dari empat bagian pizza.",
    concept: "Angka bawah menunjukkan jumlah semua potongan. Angka atas menunjukkan berapa potongan yang kita ambil.",
    formula: "3/4 = tiga dari empat bagian",
    steps: [
      "Penyebut (angka bawah) = total bagian yang sama besar.",
      "Pembilang (angka atas) = bagian yang sedang kita hitung.",
      "Makin banyak bagian yang diambil, makin besar pecahan pizza yang dimakan."
    ],
    example: "Kalau 1 dari 4 potong tersisa, bagian yang tersisa adalah 1/4.",
    quiz: {
      prompt: "Kue dipotong menjadi 8 bagian. Kamu makan 3 bagian. Pecahan yang kamu makan adalah…",
      choices: ["3/8", "8/3", "3/5", "5/8"],
      answer: 0,
      hint: "Angka bawah adalah jumlah semua potongan. Angka atas adalah yang kamu makan.",
      explain: "Betul! Totalnya 8 potong, dan yang dimakan 3, jadi 3/8."
    }
  },
  {
    id: "desimal",
    subject: "matematika",
    grade: "5",
    icon: "🧃",
    label: "MATEMATIKA",
    title: "Desimal itu bagian dari satu",
    tagline: "Angka berkoma ternyata sering kamu temui.",
    time: "3 menit",
    level: "Angka sehari-hari",
    intro: "Desimal dipakai untuk menulis bagian dari satu benda—mulai dari uang sampai ukuran minuman.",
    story: "Botol berisi 1 liter jus. Kalau diminum setengahnya, sisa jusnya 0,5 liter. Angka 0,5 artinya lima persepuluh, atau setengah.",
    concept: "Koma memisahkan angka utuh dari bagian yang lebih kecil dari satu. Setiap langkah ke kanan nilainya dibagi sepuluh.",
    formula: "0,5 = 5/10 = 1/2",
    steps: [
      "Angka pertama setelah koma adalah persepuluhan: 0,5 berarti 5 persepuluh.",
      "Dua angka setelah koma menunjukkan perseratusan: 0,25 berarti 25 perseratus.",
      "Nol di belakang desimal tidak mengubah nilai: 0,5 sama dengan 0,50."
    ],
    example: "Rp2.500,50 berarti dua ribu lima ratus rupiah dan lima puluh sen.",
    quiz: {
      prompt: "Mana yang nilainya lebih besar: 0,7 atau 0,65?",
      choices: ["0,7", "0,65", "Sama besar", "Tidak bisa dibandingkan"],
      answer: 0,
      hint: "Tulis 0,7 sebagai 0,70. Sekarang bandingkan 70 perseratus dengan 65 perseratus.",
      explain: "Betul! 0,7 = 0,70, dan 70 perseratus lebih besar dari 65 perseratus."
    }
  },
  {
    id: "persentase",
    subject: "matematika",
    grade: "6",
    icon: "🏷️",
    label: "MATEMATIKA",
    title: "Persentase & diskon",
    tagline: "Biar tahu harga asli promo, bukan cuma tulisan gede.",
    time: "4 menit",
    level: "Gampang dipakai",
    intro: "Persen artinya “dari setiap 100”. Diskon 20% berarti potongan sebesar 20 dari setiap 100 rupiah harga.",
    story: "Sepatu harganya Rp100.000 dan sedang diskon 20%. Berapa yang kamu hemat, dan berapa harga akhirnya?",
    concept: "Cari dulu nilai diskonnya, lalu kurangi dari harga awal. Diskon bukan harga yang harus dibayar.",
    formula: "diskon = persen × harga awal",
    steps: [
      "Ubah persen jadi pecahan per 100: 20% = 20/100 = 0,2.",
      "Kalikan dengan harga: 0,2 × Rp100.000 = Rp20.000.",
      "Kurangi dari harga awal: Rp100.000 − Rp20.000 = Rp80.000."
    ],
    example: "Harga setelah diskon 20% adalah Rp80.000. Kamu menghemat Rp20.000.",
    quiz: {
      prompt: "Kaos Rp50.000 mendapat diskon 10%. Berapa harga setelah diskon?",
      choices: ["Rp45.000", "Rp40.000", "Rp49.000", "Rp5.000"],
      answer: 0,
      hint: "10% dari Rp50.000 itu Rp5.000. Harga akhir = harga awal dikurangi diskon.",
      explain: "Yap! Diskonnya Rp5.000, jadi harganya Rp50.000 − Rp5.000 = Rp45.000."
    }
  },
  {
    id: "aljabar",
    subject: "matematika",
    grade: "7",
    icon: "📦",
    label: "MATEMATIKA",
    title: "PLSV: cari isi kotaknya",
    tagline: "Persamaan linear satu variabel, versi gampangnya.",
    time: "4 menit",
    level: "Pecahkan misteri",
    intro: "PLSV punya satu variabel (biasanya x) dan pangkat tertingginya satu. Namanya panjang, idenya cuma mencari angka yang belum diketahui.",
    story: "Di dalam kotak ada sejumlah kelereng. Setelah ditambah 5 kelereng, jumlahnya jadi 12. Berapa isi kotak tadi?",
    concept: "Persamaan itu seperti timbangan yang seimbang. Apa pun yang dilakukan pada satu sisi, lakukan juga pada sisi lain.",
    formula: "x + 5 = 12",
    steps: [
      "Kita ingin x sendirian di satu sisi.",
      "Karena ada +5, kurangi kedua sisi dengan 5.",
      "Jadi x = 12 − 5 = 7."
    ],
    example: "Cek lagi: 7 + 5 = 12. Pas! Isi kotak adalah 7 kelereng.",
    quiz: {
      prompt: "Kalau x + 8 = 15, berapa nilai x?",
      choices: ["23", "7", "8", "15"],
      answer: 1,
      hint: "Balikkan operasi tambah dengan mengurangi 8 dari kedua sisi.",
      explain: "Benar! x = 15 − 8 = 7. Kalau dicek, 7 + 8 memang 15."
    }
  },
  {
    id: "kelajuan",
    subject: "fisika",
    grade: "7",
    icon: "🚲",
    label: "FISIKA",
    title: "Seberapa cepat kamu melaju?",
    tagline: "Pakai perjalanan sehari-hari buat memahami kelajuan.",
    time: "4 menit",
    level: "Gerak & waktu",
    intro: "Fisika membantu kita menggambarkan dunia. Kita mulai dari pertanyaan simpel: seberapa cepat sesuatu bergerak?",
    story: "Kamu bersepeda sejauh 12 kilometer selama 2 jam. Kalau kecepatannya stabil, berapa kilometer yang ditempuh setiap jam?",
    concept: "Kelajuan membandingkan jarak yang ditempuh dengan waktu yang dibutuhkan. Satuan jarak dan waktu ikut menentukan satuannya.",
    formula: "kelajuan = jarak ÷ waktu",
    steps: [
      "Jarak yang ditempuh = 12 km.",
      "Waktu perjalanan = 2 jam.",
      "12 km ÷ 2 jam = 6 km/jam."
    ],
    example: "Pada kelajuan 6 km/jam, dalam 1 jam kamu menempuh 6 kilometer.",
    quiz: {
      prompt: "Sebuah bus menempuh 150 km dalam 3 jam. Berapa kelajuannya?",
      choices: ["50 km/jam", "450 km/jam", "153 km/jam", "30 km/jam"],
      answer: 0,
      hint: "Gunakan kelajuan = jarak ÷ waktu.",
      explain: "Betul! 150 km ÷ 3 jam = 50 km/jam."
    }
  },
  {
    id: "perbandingan",
    subject: "matematika",
    grade: "7",
    icon: "🧋",
    label: "MATEMATIKA",
    title: "Perbandingan & skala",
    tagline: "Pakai resep dan peta tanpa salah takaran.",
    time: "4 menit",
    level: "Nalar proporsi",
    intro: "Perbandingan membantu menjaga hubungan antarjumlah tetap sama meski jumlahnya diubah.",
    story: "Resep teh manis untuk 2 gelas membutuhkan 4 sendok gula. Untuk 6 gelas, berapa sendok gula yang diperlukan?",
    concept: "Kalikan semua bagian proporsi dengan faktor yang sama. Jumlah gelas 2 menjadi 6, berarti dikalikan 3.",
    formula: "2 gelas : 4 sendok = 6 gelas : 12 sendok",
    steps: [
      "Tentukan faktor perubahannya: 6 ÷ 2 = 3.",
      "Kalikan gula dengan faktor yang sama: 4 × 3 = 12.",
      "Jadi untuk 6 gelas diperlukan 12 sendok gula."
    ],
    example: "Peta berskala 1 : 100 berarti 1 cm pada peta mewakili 100 cm jarak asli.",
    quiz: {
      prompt: "Untuk 3 orang diperlukan 9 bakwan. Berapa bakwan untuk 5 orang jika porsi per orang sama?",
      choices: ["12 bakwan", "15 bakwan", "18 bakwan", "45 bakwan"],
      answer: 1,
      hint: "Satu orang mendapat 9 ÷ 3 = 3 bakwan.",
      explain: "Benar! Setiap orang mendapat 3 bakwan, jadi 5 orang mendapat 5 × 3 = 15 bakwan."
    }
  },
  {
    id: "energi",
    subject: "fisika",
    grade: "8",
    icon: "🔋",
    label: "FISIKA",
    title: "Energi & daya",
    tagline: "Bedakan berapa banyak dan seberapa cepat.",
    time: "4 menit",
    level: "Usaha & energi",
    intro: "Energi adalah kemampuan untuk melakukan usaha. Daya menyatakan seberapa cepat energi digunakan.",
    story: "Dua lampu sama-sama memakai 100 joule, tetapi lampu pertama memakai selama 10 detik dan lampu kedua 20 detik.",
    concept: "Daya adalah energi dibagi waktu. Makin cepat energi dipakai, makin besar dayanya.",
    formula: "daya = energi ÷ waktu",
    steps: [
      "Gunakan satuan joule untuk energi dan detik untuk waktu.",
      "Lampu pertama: 100 ÷ 10 = 10 watt.",
      "Lampu kedua: 100 ÷ 20 = 5 watt."
    ],
    example: "Lampu 10 watt menggunakan 10 joule setiap detik.",
    quiz: {
      prompt: "Alat menggunakan 300 joule dalam 6 detik. Berapa dayanya?",
      choices: ["50 watt", "294 watt", "1800 watt", "306 watt"],
      answer: 0,
      hint: "Daya = energi ÷ waktu.",
      explain: "Betul! 300 joule ÷ 6 detik = 50 watt."
    }
  },
  {
    id: "rata-rata",
    subject: "matematika",
    grade: "8",
    icon: "📊",
    label: "MATEMATIKA",
    title: "Rata-rata yang masuk akal",
    tagline: "Nilai rapor ternyata gampang dilacak.",
    time: "3 menit",
    level: "Statistik dasar",
    intro: "Rata-rata memberi gambaran tunggal dari sekumpulan angka.",
    story: "Nilai ulanganmu 70, 80, dan 90. Berapa nilai rata-ratamu?",
    concept: "Jumlahkan semua nilai, lalu bagi dengan banyaknya nilai.",
    formula: "rata-rata = jumlah nilai ÷ banyak nilai",
    steps: [
      "Jumlahkan: 70 + 80 + 90 = 240.",
      "Ada tiga nilai.",
      "240 ÷ 3 = 80."
    ],
    example: "Rata-rata 80 berarti nilai itu bukan setiap nilai kamu, melainkan gambaran keseluruhan.",
    quiz: {
      prompt: "Nilai 60, 70, 80, dan 90. Berapa rata-ratanya?",
      choices: ["75", "70", "80", "300"],
      answer: 0,
      hint: "Jumlahkan keempat nilai, lalu bagi dengan 4.",
      explain: "Benar! 60 + 70 + 80 + 90 = 300, lalu 300 ÷ 4 = 75."
    }
  },
  {
    id: "luas",
    subject: "matematika",
    grade: "5",
    icon: "📐",
    label: "MATEMATIKA",
    title: "Luas: berapa banyak ubin?",
    tagline: "Ukur lantai kamar tanpa menebak-nebak.",
    time: "3 menit",
    level: "Bangun datar",
    intro: "Luas mengukur seberapa besar permukaan yang tertutup, misalnya lantai atau meja.",
    story: "Lantai kamar berbentuk persegi panjang dengan panjang 4 meter dan lebar 3 meter.",
    concept: "Untuk persegi panjang, luas didapat dengan mengalikan panjang dan lebar. Satuannya menjadi satuan persegi.",
    formula: "luas = panjang × lebar",
    steps: [
      "Panjang lantai = 4 meter.",
      "Lebarnya = 3 meter.",
      "Luas = 4 × 3 = 12 meter persegi."
    ],
    example: "Lantai seluas 12 m² dapat ditutupi 12 ubin berukuran 1 m².",
    quiz: {
      prompt: "Meja panjangnya 5 m dan lebarnya 4 m. Berapa luas permukaannya?",
      choices: ["9 m²", "20 m²", "18 m²", "20 m"],
      answer: 1,
      hint: "Kalikan panjang dengan lebar dan tulis satuannya dalam meter persegi.",
      explain: "Betul! 5 m × 4 m = 20 m²."
    }
  },
  {
    id: "volume",
    subject: "matematika",
    grade: "6",
    icon: "📦",
    label: "MATEMATIKA",
    title: "Volume kotak dan kardus",
    tagline: "Cari tahu berapa banyak barang yang muat.",
    time: "4 menit",
    level: "Bangun ruang",
    intro: "Volume menyatakan ruang yang bisa diisi oleh sebuah benda tiga dimensi.",
    story: "Kardus berbentuk balok punya panjang 4 cm, lebar 3 cm, dan tinggi 2 cm.",
    concept: "Volume balok adalah hasil kali panjang, lebar, dan tinggi. Satuan panjang menjadi satuan kubik.",
    formula: "volume = panjang × lebar × tinggi",
    steps: [
      "Kalikan panjang dan lebar: 4 × 3 = 12 cm².",
      "Kalikan hasilnya dengan tinggi: 12 × 2 = 24.",
      "Jadi volume kardus adalah 24 cm³."
    ],
    example: "Kubus sisi 1 cm volumenya 1 cm³; kardus tadi muat setara 24 kubus seperti itu.",
    quiz: {
      prompt: "Balok berukuran 5 cm × 2 cm × 3 cm. Berapa volumenya?",
      choices: ["10 cm³", "30 cm³", "30 cm²", "15 cm³"],
      answer: 1,
      hint: "Kalikan ketiga ukuran: panjang × lebar × tinggi.",
      explain: "Benar! 5 × 2 × 3 = 30 cm³."
    }
  },
  {
    id: "peluang",
    subject: "matematika",
    grade: "10",
    icon: "🎲",
    label: "MATEMATIKA",
    title: "Peluang: seberapa mungkin?",
    tagline: "Tebak hasil dadu dengan alasan yang masuk akal.",
    time: "4 menit",
    level: "Kemungkinan",
    intro: "Peluang menggambarkan seberapa mungkin suatu kejadian terjadi.",
    story: "Di dalam kantong ada 3 kelereng merah dan 2 kelereng biru. Kamu mengambil satu tanpa melihat.",
    concept: "Jika semua hasil sama mungkin, peluang kejadian adalah jumlah hasil yang diinginkan dibagi jumlah semua hasil.",
    formula: "peluang = hasil yang diinginkan ÷ semua hasil",
    steps: [
      "Jumlah seluruh kelereng = 3 + 2 = 5.",
      "Ada 3 kelereng merah.",
      "Peluang mengambil merah = 3/5."
    ],
    example: "Peluang 1 berarti pasti terjadi; peluang 0 berarti mustahil terjadi.",
    quiz: {
      prompt: "Sebuah koin punya sisi angka dan gambar. Peluang mendapat sisi angka adalah…",
      choices: ["1/4", "1/2", "1", "2"],
      answer: 1,
      hint: "Ada satu sisi angka dari dua sisi yang sama mungkin.",
      explain: "Betul! Peluangnya 1 dari 2 sisi, yaitu 1/2."
    }
  },
  {
    id: "suhu",
    subject: "fisika",
    grade: "7",
    icon: "🌡️",
    label: "FISIKA",
    title: "Suhu dan perubahan panas",
    tagline: "Baca termometer dan bandingkan suhu.",
    time: "3 menit",
    level: "Kalor",
    intro: "Suhu memberi tahu seberapa panas atau dingin suatu benda, sedangkan kalor adalah energi yang berpindah karena perbedaan suhu.",
    story: "Teh bersuhu 70°C dibiarkan hingga menjadi 40°C. Teh kehilangan energi panas ke lingkungan yang lebih dingin.",
    concept: "Kalor berpindah dari benda bersuhu lebih tinggi ke benda bersuhu lebih rendah sampai keduanya makin mendekati suhu seimbang.",
    formula: "perubahan suhu = suhu akhir − suhu awal",
    steps: [
      "Suhu awal teh = 70°C.",
      "Suhu akhirnya = 40°C.",
      "Perubahannya 40 − 70 = −30°C, artinya suhu turun 30°C."
    ],
    example: "Air membeku pada 0°C dalam tekanan normal.",
    quiz: {
      prompt: "Suhu ruangan naik dari 24°C menjadi 29°C. Berapa kenaikannya?",
      choices: ["5°C", "53°C", "−5°C", "29°C"],
      answer: 0,
      hint: "Kurangi suhu awal dari suhu akhir.",
      explain: "Benar! 29°C − 24°C = 5°C."
    }
  },
  {
    id: "tekanan",
    subject: "fisika",
    grade: "8",
    icon: "👟",
    label: "FISIKA",
    title: "Tekanan: gaya pada permukaan",
    tagline: "Kenapa sepatu hak terasa lebih menekan?",
    time: "4 menit",
    level: "Gaya & tekanan",
    intro: "Tekanan menunjukkan seberapa besar gaya yang bekerja pada setiap luas permukaan.",
    story: "Gaya tubuh yang sama terasa lebih menekan saat bertumpu pada ujung sepatu yang kecil daripada sol yang lebar.",
    concept: "Untuk gaya yang sama, bidang sentuh lebih kecil menghasilkan tekanan lebih besar.",
    formula: "tekanan = gaya ÷ luas bidang (P = F/A)",
    steps: [
      "Gaya diukur dalam newton (N).",
      "Luas bidang diukur dalam meter persegi (m²).",
      "Satuan tekanan adalah pascal (Pa), setara dengan N/m²."
    ],
    example: "Gaya 100 N pada bidang 0,02 m² menghasilkan tekanan 5.000 Pa.",
    quiz: {
      prompt: "Gaya 120 N bekerja pada bidang seluas 0,04 m². Berapa tekanannya?",
      choices: ["3.000 Pa", "4.800 Pa", "120,04 Pa", "480 Pa"],
      answer: 0,
      hint: "Bagi gaya dengan luas: 120 ÷ 0,04.",
      explain: "Betul! 120 N ÷ 0,04 m² = 3.000 Pa."
    }
  },
  {
    id: "listrik",
    subject: "fisika",
    grade: "9",
    icon: "💡",
    label: "FISIKA",
    title: "Arus, tegangan, dan hambatan",
    tagline: "Kenalan dengan listrik lewat baterai dan lampu.",
    time: "4 menit",
    level: "Listrik dasar",
    intro: "Tegangan mendorong aliran muatan listrik, arus mengukur alirannya, dan hambatan menahan aliran tersebut.",
    story: "Rangkaian sederhana memiliki hambatan 3 ohm dan dialiri arus 2 ampere.",
    concept: "Hukum Ohm menghubungkan ketiganya: tegangan sama dengan arus dikali hambatan.",
    formula: "tegangan = arus × hambatan (V = I × R)",
    steps: [
      "Arus = 2 ampere (A).",
      "Hambatan = 3 ohm (Ω).",
      "Tegangan = 2 × 3 = 6 volt (V)."
    ],
    example: "Jika tegangan tetap, hambatan lebih besar membuat arus lebih kecil.",
    quiz: {
      prompt: "Tegangan 12 V dipasang pada hambatan 3 Ω. Berapa arusnya?",
      choices: ["4 A", "36 A", "9 A", "15 A"],
      answer: 0,
      hint: "Dari V = I × R, susun ulang menjadi I = V ÷ R.",
      explain: "Benar! I = 12 V ÷ 3 Ω = 4 A."
    }
  },
  {
    id: "bilangan-sd",
    subject: "matematika",
    grade: "1",
    icon: "🔢",
    label: "MATEMATIKA",
    title: "Mengenal bilangan",
    tagline: "Hitung benda dan kenali angka 1 sampai 20.",
    time: "3 menit",
    level: "Dasar SD",
    intro: "Bilangan digunakan untuk menyatakan banyaknya benda.",
    story: "Di meja ada 3 pensil, lalu ditambah 2 pensil.",
    concept: "Bilangan membantu kita membandingkan dan menghitung benda.",
    formula: "3 benda + 2 benda = 5 benda",
    steps: ["Angka menunjukkan jumlah.", "Urutkan mulai dari angka 1.", "Bandingkan jumlah dua kelompok."],
    example: "Kelompok 5 apel lebih banyak daripada kelompok 3 apel.",
    quiz: { prompt: "Ada 4 kelereng ditambah 3 kelereng. Berapa semuanya?", choices: ["6", "7", "8", "9"], answer: 1, hint: "Hitung satu per satu mulai dari 4.", explain: "Benar! 4 + 3 = 7." }
  },
  {
    id: "penjumlahan-sd",
    subject: "matematika",
    grade: "1",
    icon: "➕",
    label: "MATEMATIKA",
    title: "Penjumlahan dengan gambar",
    tagline: "Gabungkan benda untuk belajar tambah.",
    time: "3 menit",
    level: "Dasar SD",
    intro: "Penjumlahan berarti menggabungkan dua kelompok menjadi satu.",
    story: "Ada 2 jeruk di keranjang merah dan 4 jeruk di keranjang biru.",
    concept: "Kita menambahkan banyaknya benda dari kedua kelompok.",
    formula: "2 + 4 = 6",
    steps: ["Hitung kelompok pertama.", "Hitung kelompok kedua.", "Gabungkan lalu hitung semua."],
    example: "2 pensil + 5 pensil = 7 pensil.",
    quiz: { prompt: "Berapa hasil 5 + 4?", choices: ["8", "9", "10", "7"], answer: 1, hint: "Mulai dari 5 lalu hitung empat langkah.", explain: "Benar! 5 + 4 = 9." }
  },
  {
    id: "pengurangan-sd",
    subject: "matematika",
    grade: "2",
    icon: "➖",
    label: "MATEMATIKA",
    title: "Pengurangan dan sisa",
    tagline: "Cari tahu berapa yang tersisa.",
    time: "3 menit",
    level: "Dasar SD",
    intro: "Pengurangan digunakan untuk mencari sisa atau selisih.",
    story: "Mila punya 8 permen. Ia memberi 3 kepada teman.",
    concept: "Kurangi jumlah awal dengan yang diambil atau diberikan.",
    formula: "8 - 3 = 5",
    steps: ["Tulis jumlah awal.", "Kurangi yang diberikan.", "Hasilnya adalah sisanya."],
    example: "10 pensil - 6 pensil = 4 pensil tersisa.",
    quiz: { prompt: "Berapa hasil 12 - 5?", choices: ["6", "7", "8", "17"], answer: 1, hint: "Hitung mundur lima langkah dari 12.", explain: "Benar! 12 - 5 = 7." }
  },
  {
    id: "perkalian-sd",
    subject: "matematika",
    grade: "2",
    icon: "✖️",
    label: "MATEMATIKA",
    title: "Perkalian sebagai penjumlahan berulang",
    tagline: "Kelompok-kelompok yang sama lebih cepat dihitung.",
    time: "4 menit",
    level: "Dasar SD",
    intro: "Perkalian menjumlahkan kelompok dengan ukuran yang sama berulang kali.",
    story: "Ada 3 piring, masing-masing berisi 4 buah.",
    concept: "3 kelompok berisi 4 sama artinya 3 × 4.",
    formula: "3 × 4 = 4 + 4 + 4",
    steps: ["Hitung isi satu kelompok.", "Hitung banyak kelompok.", "Kalikan keduanya."],
    example: "5 × 2 = 2 + 2 + 2 + 2 + 2 = 10.",
    quiz: { prompt: "Berapa 4 × 3?", choices: ["7", "12", "9", "16"], answer: 1, hint: "Tiga ditambah tiga ditambah tiga ditambah tiga.", explain: "Benar! 4 × 3 = 12." }
  },
  {
    id: "pembagian-sd",
    subject: "matematika",
    grade: "3",
    icon: "➗",
    label: "MATEMATIKA",
    title: "Pembagian menjadi bagian sama",
    tagline: "Bagi kue agar setiap orang mendapat sama.",
    time: "4 menit",
    level: "Dasar SD",
    intro: "Pembagian membagi jumlah menjadi kelompok-kelompok sama besar.",
    story: "12 permen dibagikan kepada 3 anak sama banyak.",
    concept: "Jumlah permen dibagi banyak anak menghasilkan isi setiap anak.",
    formula: "12 ÷ 3 = 4",
    steps: ["Tulis jumlah semua benda.", "Tentukan banyak penerima.", "Bagikan sampai habis sama rata."],
    example: "20 kelereng dibagi 5 kotak = 4 kelereng tiap kotak.",
    quiz: { prompt: "18 dibagi 3 hasilnya…", choices: ["5", "6", "7", "9"], answer: 1, hint: "Berapa kali 3 menghasilkan 18?", explain: "Benar! 3 × 6 = 18, jadi 18 ÷ 3 = 6." }
  },
  {
    id: "pengukuran-sd",
    subject: "matematika",
    grade: "3",
    icon: "📏",
    label: "MATEMATIKA",
    title: "Panjang, berat, dan waktu",
    tagline: "Kenali satuan yang dipakai setiap hari.",
    time: "4 menit",
    level: "Dasar SD",
    intro: "Pengukuran membandingkan benda dengan satuan yang seragam.",
    story: "Panjang meja diukur memakai meter, berat beras memakai kilogram, dan lama belajar memakai jam.",
    concept: "Pilih satuan yang sesuai dengan besaran yang diukur.",
    formula: "1 m = 100 cm; 1 kg = 1.000 g",
    steps: ["Tentukan apa yang diukur.", "Pilih satuan yang tepat.", "Gunakan alat ukur dan baca hasilnya."],
    example: "1 jam = 60 menit.",
    quiz: { prompt: "2 meter sama dengan…", choices: ["20 cm", "200 cm", "2 cm", "2.000 cm"], answer: 1, hint: "Satu meter sama dengan seratus sentimeter.", explain: "Benar! 2 × 100 = 200 cm." }
  },
  {
    id: "keliling-sd",
    subject: "matematika",
    grade: "4",
    icon: "⬛",
    label: "MATEMATIKA",
    title: "Keliling bangun datar",
    tagline: "Hitung panjang tepi suatu bentuk.",
    time: "4 menit",
    level: "Dasar SD",
    intro: "Keliling adalah jumlah panjang semua sisi pada tepi bangun.",
    story: "Sebidang taman persegi panjang memiliki panjang 8 m dan lebar 5 m.",
    concept: "Untuk persegi panjang, jumlahkan panjang dua sisi dan lebar dua sisi.",
    formula: "keliling = 2 × (panjang + lebar)",
    steps: ["Catat panjang dan lebar.", "Jumlahkan keduanya.", "Kalikan hasilnya dengan 2."],
    example: "Keliling taman = 2 × (8 + 5) = 26 m.",
    quiz: { prompt: "Persegi panjang berukuran 6 cm × 4 cm kelilingnya…", choices: ["10 cm", "20 cm", "24 cm", "12 cm"], answer: 1, hint: "Gunakan 2 × (6 + 4).", explain: "Benar! 2 × 10 = 20 cm." }
  },
  {
    id: "bilangan-bulat",
    subject: "matematika",
    grade: "7",
    icon: "🌡️",
    label: "MATEMATIKA",
    title: "Bilangan bulat",
    tagline: "Positif, negatif, nol, dan garis bilangan.",
    time: "4 menit",
    level: "SMP",
    intro: "Bilangan bulat mencakup nol, bilangan positif, dan bilangan negatif.",
    story: "Suhu 3°C turun 8°C menjadi −5°C.",
    concept: "Pada garis bilangan, ke kanan makin besar dan ke kiri makin kecil.",
    formula: "3 - 8 = -5",
    steps: ["Mulai dari 3.", "Turun 8 langkah ke kiri.", "Hasilnya −5."],
    example: "−4 lebih kecil daripada −1.",
    quiz: { prompt: "Berapa 5 + (−8)?", choices: ["13", "−3", "3", "−13"], answer: 1, hint: "Tambah negatif berarti bergerak ke kiri pada garis bilangan.", explain: "Benar! 5 + (−8) = −3." }
  },
  {
    id: "fpb-kpk",
    subject: "matematika",
    grade: "7",
    icon: "🧩",
    label: "MATEMATIKA",
    title: "FPB dan KPK",
    tagline: "Temukan pembagi atau kelipatan bersama.",
    time: "4 menit",
    level: "SMP",
    intro: "FPB adalah faktor bersama terbesar; KPK adalah kelipatan bersama terkecil.",
    story: "Lampu A menyala tiap 4 detik dan lampu B tiap 6 detik.",
    concept: "KPK membantu mencari kapan dua pola bertemu lagi.",
    formula: "KPK(4, 6) = 12",
    steps: ["Daftar kelipatan 4 dan 6.", "Cari kelipatan terkecil yang sama.", "Untuk 4 dan 6, hasilnya 12."],
    example: "FPB(12, 18) = 6.",
    quiz: { prompt: "KPK dari 3 dan 5 adalah…", choices: ["8", "15", "30", "10"], answer: 1, hint: "Cari kelipatan terkecil yang sama.", explain: "Benar! Kelipatan bersama terkecil 3 dan 5 adalah 15." }
  },
  {
    id: "persamaan-kuadrat",
    subject: "matematika",
    grade: "9",
    icon: "〽️",
    label: "MATEMATIKA",
    title: "Persamaan kuadrat",
    tagline: "Temukan akar persamaan berpangkat dua.",
    time: "5 menit",
    level: "SMP",
    intro: "Persamaan kuadrat memiliki bentuk ax² + bx + c = 0.",
    story: "Untuk x² − 5x + 6 = 0, kita mencari nilai x yang membuat persamaan bernilai nol.",
    concept: "Faktorkan menjadi dua kurung, lalu samakan setiap faktor dengan nol.",
    formula: "(x - 2)(x - 3) = 0",
    steps: ["Cari dua angka yang dijumlahkan −5.", "Angka itu dikalikan menghasilkan 6.", "Akarnya adalah x = 2 atau x = 3."],
    example: "Cek x = 2: 4 − 10 + 6 = 0.",
    quiz: { prompt: "Akar persamaan x² − 9 = 0 adalah…", choices: ["x = 9", "x = ±3", "x = 0", "x = ±9"], answer: 1, hint: "Gunakan x² = 9.", explain: "Benar! x = 3 atau x = −3." }
  },
  {
    id: "eksponen",
    subject: "matematika",
    grade: "10",
    icon: "🧮",
    label: "MATEMATIKA",
    title: "Eksponen dan pangkat",
    tagline: "Perkalian berulang ditulis lebih ringkas.",
    time: "4 menit",
    level: "SMA",
    intro: "Eksponen menyatakan perkalian berulang dari bilangan pokok.",
    story: "2³ berarti 2 × 2 × 2.",
    concept: "Pangkat menunjukkan berapa kali bilangan pokok dikalikan.",
    formula: "a^m × a^n = a^(m+n)",
    steps: ["Basis yang sama dapat digabung.", "Jika dikali, pangkat dijumlahkan.", "2² × 2³ = 2⁵."],
    example: "2⁵ = 32.",
    quiz: { prompt: "Berapa hasil 2³ × 2²?", choices: ["2⁵", "2⁶", "4⁵", "2¹"], answer: 0, hint: "Jumlahkan pangkat saat basis sama dikalikan.", explain: "Benar! 2³ × 2² = 2³⁺² = 2⁵." }
  },
  {
    id: "logaritma",
    subject: "matematika",
    grade: "10",
    icon: "📈",
    label: "MATEMATIKA",
    title: "Logaritma",
    tagline: "Tanya pangkat yang dibutuhkan.",
    time: "5 menit",
    level: "SMA",
    intro: "Logaritma adalah kebalikan dari eksponen.",
    story: "Karena 10² = 100, maka logaritma basis 10 dari 100 adalah 2.",
    concept: "Jika b^x = y, maka log_b(y) = x.",
    formula: "log₁₀(100) = 2",
    steps: ["Tentukan basis logaritma.", "Cari pangkat yang menghasilkan bilangan.", "Untuk 10² = 100, hasilnya 2."],
    example: "log₂(8) = 3.",
    quiz: { prompt: "Berapa log₂(16)?", choices: ["2", "3", "4", "8"], answer: 2, hint: "Cari pangkat n agar 2ⁿ = 16.", explain: "Benar! 2⁴ = 16, jadi log₂(16) = 4." }
  },
  {
    id: "fungsi",
    subject: "matematika",
    grade: "10",
    icon: "↔️",
    label: "MATEMATIKA",
    title: "Fungsi dan pemetaan",
    tagline: "Setiap masukan mempunyai satu keluaran.",
    time: "4 menit",
    level: "SMA",
    intro: "Fungsi menghubungkan setiap nilai input dengan tepat satu nilai output.",
    story: "Fungsi f(x) = 2x + 1 mengubah nilai x menjadi 2 kali x ditambah 1.",
    concept: "Masukkan nilai x untuk mendapat nilai y.",
    formula: "f(x) = 2x + 1",
    steps: ["Pilih nilai x.", "Kalikan dengan 2.", "Tambahkan 1 untuk mendapat f(x)."],
    example: "f(3) = 2(3) + 1 = 7.",
    quiz: { prompt: "Jika f(x) = 3x − 2, berapa f(4)?", choices: ["10", "12", "14", "8"], answer: 0, hint: "Kalikan 4 dengan 3, lalu kurangi 2.", explain: "Benar! f(4) = 12 − 2 = 10." }
  },
  {
    id: "trigonometri",
    subject: "matematika",
    grade: "10",
    icon: "📐",
    label: "MATEMATIKA",
    title: "Perbandingan trigonometri",
    tagline: "Hubungkan sudut dengan sisi segitiga.",
    time: "5 menit",
    level: "SMA",
    intro: "Sinus, cosinus, dan tangen membandingkan sisi-sisi segitiga siku-siku.",
    story: "Pada segitiga siku-siku, sinus sudut adalah depan dibagi miring.",
    concept: "Pilih sisi yang berhadapan dan sisi miring sesuai sudut.",
    formula: "sin θ = depan/miring",
    steps: ["Tentukan sudut yang dipakai.", "Tandai sisi depan dan miring.", "Gunakan rumus perbandingan yang sesuai."],
    example: "sin 30° = 1/2.",
    quiz: { prompt: "Pada segitiga siku-siku, sin θ =…", choices: ["depan/miring", "samping/depan", "miring/samping", "depan/samping"], answer: 0, hint: "Sinus selalu menggunakan sisi depan dibagi sisi miring.", explain: "Benar! sin θ = sisi depan dibagi sisi miring." }
  },
  {
    id: "vektor",
    subject: "matematika",
    grade: "10",
    icon: "↗️",
    label: "MATEMATIKA",
    title: "Vektor di bidang",
    tagline: "Gabungkan arah dan besar.",
    time: "5 menit",
    level: "SMA",
    intro: "Vektor memiliki besar dan arah, berbeda dengan skalar yang hanya memiliki besar.",
    story: "Vektor u = (3, 2) bergerak 3 satuan ke kanan dan 2 satuan ke atas.",
    concept: "Penjumlahan vektor dilakukan komponen per komponen.",
    formula: "(a, b) + (c, d) = (a+c, b+d)",
    steps: ["Jumlahkan komponen x.", "Jumlahkan komponen y.", "Jangan mencampur komponen yang berbeda."],
    example: "(3, 2) + (1, 4) = (4, 6).",
    quiz: { prompt: "Hasil (2, 5) + (3, −1) adalah…", choices: ["(5, 4)", "(−1, 6)", "(6, 5)", "(5, −6)"], answer: 0, hint: "Jumlahkan x dengan x dan y dengan y.", explain: "Benar! (2+3, 5−1) = (5, 4)." }
  },
  {
    id: "limit",
    subject: "matematika",
    grade: "11",
    icon: "♾️",
    label: "MATEMATIKA",
    title: "Limit fungsi",
    tagline: "Lihat nilai yang didekati fungsi.",
    time: "5 menit",
    level: "SMA",
    intro: "Limit menjelaskan nilai yang didekati oleh suatu fungsi saat input mendekati angka tertentu.",
    story: "Saat x mendekati 2, fungsi f(x) = x + 3 mendekati 5.",
    concept: "Limit tidak selalu bergantung pada nilai fungsi tepat di titik itu.",
    formula: "lim(x→2) (x + 3) = 5",
    steps: ["Substitusikan nilai pendekatan.", "Jika hasil wajar, itulah nilainya.", "Jika bentuk tak tentu, gunakan penyederhanaan."],
    example: "lim(x→3) 2x = 6.",
    quiz: { prompt: "Berapa lim(x→4) (x + 1)?", choices: ["3", "4", "5", "6"], answer: 2, hint: "Substitusikan x = 4.", explain: "Benar! 4 + 1 = 5." }
  },
  {
    id: "turunan",
    subject: "matematika",
    grade: "11",
    icon: "📉",
    label: "MATEMATIKA",
    title: "Turunan sebagai laju perubahan",
    tagline: "Cari seberapa cepat sesuatu berubah.",
    time: "5 menit",
    level: "SMA",
    intro: "Turunan mengukur laju perubahan suatu fungsi.",
    story: "Jika jarak adalah s(t) = t², kecepatannya adalah turunan s(t).",
    concept: "Turunan xⁿ adalah n·xⁿ⁻¹.",
    formula: "d/dx(x²) = 2x",
    steps: ["Kalikan pangkat dengan koefisien.", "Kurangi pangkat dengan satu.", "Konstanta turunannya nol."],
    example: "Turunan 3x² adalah 6x.",
    quiz: { prompt: "Turunan dari f(x) = x³ adalah…", choices: ["3x²", "x²", "3x", "x³"], answer: 0, hint: "Turunkan pangkat 3 menjadi koefisien, lalu kurangi pangkat satu.", explain: "Benar! d/dx(x³) = 3x²." }
  },
  {
    id: "integral",
    subject: "matematika",
    grade: "12",
    icon: "∫",
    label: "MATEMATIKA",
    title: "Integral dan luas di bawah kurva",
    tagline: "Jumlahkan perubahan secara kontinu.",
    time: "5 menit",
    level: "SMA",
    intro: "Integral dapat digunakan untuk mencari luas daerah atau menjumlahkan banyak potongan kecil.",
    story: "Integral x dx menghasilkan setengah kuadrat x ditambah konstanta.",
    concept: "Integral tak tentu adalah kebalikan dari turunan.",
    formula: "∫ x dx = x²/2 + C",
    steps: ["Tambahkan 1 pada pangkat.", "Bagi dengan pangkat yang baru.", "Tambahkan konstanta C."],
    example: "Turunan x²/2 adalah x.",
    quiz: { prompt: "Integral tak tentu dari 2x adalah…", choices: ["x² + C", "2 + C", "x + C", "x²/2 + C"], answer: 0, hint: "Naikkan pangkat x, lalu bagi dengan pangkat baru.", explain: "Benar! ∫2x dx = x² + C." }
  },
  {
    id: "usaha-smp",
    subject: "fisika",
    grade: "8",
    icon: "🛠️",
    label: "FISIKA",
    title: "Usaha dan energi",
    tagline: "Gaya yang digunakan untuk memindahkan benda.",
    time: "4 menit",
    level: "SMP",
    intro: "Usaha terjadi bila gaya menyebabkan benda berpindah sejauh tertentu.",
    story: "Kotak ditarik dengan gaya 10 N sejauh 2 meter.",
    concept: "Jika arah gaya dan perpindahan sejajar, usaha adalah gaya dikali perpindahan.",
    formula: "usaha = gaya × perpindahan",
    steps: ["Gaya = 10 N.", "Perpindahan = 2 m.", "Usaha = 10 × 2 = 20 joule."],
    example: "Satuan usaha adalah joule.",
    quiz: { prompt: "Gaya 15 N memindahkan benda sejauh 3 m. Berapa usaha?", choices: ["45 J", "18 J", "5 J", "30 J"], answer: 0, hint: "Kalikan gaya dengan perpindahan.", explain: "Benar! 15 N × 3 m = 45 J." }
  },
  {
    id: "momentum",
    subject: "fisika",
    grade: "10",
    icon: "🏎️",
    label: "FISIKA",
    title: "Momentum",
    tagline: "Ukuran kesulitan menghentikan benda bergerak.",
    time: "4 menit",
    level: "SMA",
    intro: "Momentum adalah hasil kali massa dan kecepatan.",
    story: "Mobil bermassa 1.000 kg bergerak 20 m/s.",
    concept: "Benda bermassa besar atau bergerak cepat memiliki momentum besar.",
    formula: "p = m × v",
    steps: ["Catat massa.", "Catat kecepatan.", "Kalikan kedua besaran."],
    example: "p = 1.000 × 20 = 20.000 kg·m/s.",
    quiz: { prompt: "Benda bermassa 5 kg bergerak 4 m/s. Momentum…", choices: ["20 kg·m/s", "9 kg·m/s", "1 kg·m/s", "0,8 kg·m/s"], answer: 0, hint: "Gunakan p = m × v.", explain: "Benar! 5 × 4 = 20 kg·m/s." }
  },
  {
    id: "gelombang",
    subject: "fisika",
    grade: "11",
    icon: "〰️",
    label: "FISIKA",
    title: "Gelombang dan frekuensi",
    tagline: "Hubungkan cepat rambat, panjang, dan frekuensi gelombang.",
    time: "5 menit",
    level: "SMA",
    intro: "Gelombang membawa energi tanpa memindahkan materi secara keseluruhan.",
    story: "Gelombang memiliki panjang gelombang 2 m dan frekuensi 5 Hz.",
    concept: "Cepat rambat gelombang adalah panjang gelombang dikali frekuensi.",
    formula: "v = λ × f",
    steps: ["λ = 2 m.", "f = 5 Hz.", "v = 2 × 5 = 10 m/s."],
    example: "Gelombang bunyi dan cahaya adalah contoh gelombang.",
    quiz: { prompt: "λ = 3 m dan f = 4 Hz. Berapa cepat rambat?", choices: ["12 m/s", "7 m/s", "1 m/s", "34 m/s"], answer: 0, hint: "Kalikan panjang gelombang dengan frekuensi.", explain: "Benar! 3 × 4 = 12 m/s." }
  },
  {
    id: "optik",
    subject: "fisika",
    grade: "11",
    icon: "🔍",
    label: "FISIKA",
    title: "Cahaya dan lensa",
    tagline: "Pahami pembiasan dan bayangan.",
    time: "5 menit",
    level: "SMA",
    intro: "Cahaya dapat dipantulkan dan dibiaskan saat melewati medium berbeda.",
    story: "Lensa cembung dapat mengumpulkan berkas cahaya.",
    concept: "Lensa cembung dapat membentuk bayangan nyata atau maya tergantung posisi benda.",
    formula: "1/f = 1/s + 1/s'",
    steps: ["Tentukan jarak benda s.", "Tentukan jarak fokus f.", "Gunakan persamaan lensa untuk mencari bayangan s'."],
    example: "Kaca pembesar menggunakan lensa cembung.",
    quiz: { prompt: "Lensa cembung dikenal dapat…", choices: ["mengumpulkan cahaya", "menghamburkan cahaya", "menghilangkan cahaya", "membekukan cahaya"], answer: 0, hint: "Berat pusat bayangan cahaya ke satu titik.", explain: "Benar! Lensa cembung mengumpulkan cahaya." }
  },
  {
    id: "gaya",
    subject: "fisika",
    grade: "8",
    icon: "🛒",
    label: "FISIKA",
    title: "Dorongan, massa, dan percepatan",
    tagline: "Kenapa troli kosong lebih gampang didorong?",
    time: "5 menit",
    level: "Gaya & gerak",
    intro: "Pernah mendorong troli belanja yang penuh? Kita pakai pengalaman itu untuk memahami hubungan gaya dan gerak.",
    story: "Troli kosong lebih mudah dipercepat daripada troli penuh. Untuk membuat benda yang lebih berat bergerak makin cepat, dibutuhkan dorongan yang lebih besar.",
    concept: "Untuk massa yang sama, gaya lebih besar menghasilkan percepatan lebih besar. Untuk percepatan yang sama, massa lebih besar butuh gaya lebih besar.",
    formula: "gaya = massa × percepatan (F = m × a)",
    steps: [
      "Massa diukur dalam kilogram (kg).",
      "Percepatan diukur dalam meter per sekon kuadrat (m/s²).",
      "Kalikan keduanya untuk mendapat gaya dalam newton (N)."
    ],
    example: "Benda 2 kg dipercepat 3 m/s²: F = 2 × 3 = 6 N.",
    quiz: {
      prompt: "Benda bermassa 4 kg mengalami percepatan 2 m/s². Berapa gaya yang bekerja?",
      choices: ["8 N", "6 N", "2 N", "16 N"],
      answer: 0,
      hint: "Gunakan F = m × a. Kalikan 4 kg dengan 2 m/s².",
      explain: "Benar! F = 4 × 2 = 8 N."
    }
  }
];

const storageKey = "ruang-nalar-selesai-v1";
const grid = document.querySelector("#lesson-grid");
const emptyState = document.querySelector("#empty-state");
const lessonSearch = document.querySelector("#lesson-search");
const gradeFilter = document.querySelector("#grade-filter");
const catalog = document.querySelector("#materi");
const lessonView = document.querySelector("#lesson-view");
const lessonContent = document.querySelector("#lesson-content");
const progressFill = document.querySelector("#progress-fill");
const progressTrack = document.querySelector(".progress-track");
const progressMessage = document.querySelector("#progress-message");
const headerCompleted = document.querySelector("#header-completed");
const activeFilterButtons = document.querySelectorAll("[data-filter]");
let activeFilter = "semua";
let activeGrade = "semua";
let searchQuery = "";
let activeLesson = null;
let answeredCorrectly = false;
let completedLessons = loadProgress();

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      return new Set();
    }

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Format progres bukan daftar misi.");
    }
    return new Set(parsed.filter((id) => lessons.some((lesson) => lesson.id === id)));
  } catch (error) {
    console.warn("Progres tersimpan tidak bisa dibaca; memulai progres baru.", error);
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completedLessons]));
    return true;
  } catch (error) {
    console.error("Progres tidak bisa disimpan di perangkat ini.", error);
    return false;
  }
}

function renderProgress() {
  const completed = completedLessons.size;
  const total = lessons.length;
  const percentage = (completed / total) * 100;
  const resetButton = document.querySelector("#reset-progress");

  headerCompleted.textContent = String(completed);
  document.querySelector("#header-total").textContent = String(total);
  progressFill.style.width = `${percentage}%`;
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(completed));
  resetButton.hidden = completed === 0;

  if (completed === total) {
    progressMessage.textContent = "Semua misi selesai. Keren, kamu terus belajar!";
  } else if (completed > 0) {
    progressMessage.textContent = `${completed} misi selesai. Satu langkah lagi bikin makin paham.`;
  } else {
    progressMessage.textContent = "Pilih satu misi buat mulai.";
  }
}

function formatGrade(grade) {
  const number = Number(grade);
  if (number <= 6) {
    return `Kelas ${number} SD`;
  }
  if (number <= 9) {
    return `Kelas ${number} SMP`;
  }
  return `Kelas ${number} SMA`;
}

function renderCards() {
  const visibleLessons = lessons.filter(
    (lesson) =>
      (activeFilter === "semua" || lesson.subject === activeFilter) &&
      (activeGrade === "semua" || lesson.grade === activeGrade) &&
      [lesson.title, lesson.tagline, lesson.level, lesson.intro, lesson.subject, lesson.grade]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(searchQuery)
  );

  grid.innerHTML = visibleLessons
    .map((lesson) => {
      const done = completedLessons.has(lesson.id);
      return `
        <button class="lesson-card" type="button" data-id="${lesson.id}" data-subject="${lesson.subject}">
          <span class="card-topline">
            <span class="card-icon" aria-hidden="true">${lesson.icon}</span>
            <span class="card-tag">${lesson.label}</span>
          </span>
          <h3>${lesson.title}</h3>
          <p>${lesson.tagline}</p>
          <span class="card-footer">
            <span>${lesson.time} · ${formatGrade(lesson.grade)}</span>
            <span class="${done ? "card-done" : "card-cta"}">${done ? "✓ Selesai" : "Mulai →"}</span>
          </span>
        </button>
      `;
    })
    .join("");

  emptyState.hidden = visibleLessons.length > 0;
  emptyState.textContent = searchQuery
    ? `Belum ada materi yang cocok dengan “${lessonSearch.value.trim()}”. Coba kata lain.`
    : "Belum ada misi di sini. Coba pilih kategori lain.";
}

function renderLesson(lesson) {
  activeLesson = lesson;
  answeredCorrectly = false;
  catalog.hidden = true;
  document.querySelector(".progress-section").hidden = true;
  document.querySelector(".kind-note").hidden = true;
  lessonView.hidden = false;
  lessonContent.innerHTML = `
    <article class="lesson-sheet">
      <div class="lesson-meta">
        <span class="${lesson.subject === "fisika" ? "meta-physics" : ""}">${lesson.label}</span>
        <span>${lesson.time}</span>
        <span>${formatGrade(lesson.grade)}</span>
      </div>
      <h1 class="lesson-title" id="lesson-title" tabindex="-1">${lesson.title}</h1>
      <p class="lesson-intro">${lesson.intro}</p>

      <div class="story-box">
        <p class="box-label">Bayangin ini</p>
        <p>${lesson.story}</p>
      </div>

      <div class="concept-box">
        <p class="box-label">Intinya</p>
        <p>${lesson.concept}</p>
        <span class="formula">${lesson.formula}</span>
        <ol class="lesson-steps">
          ${lesson.steps.map((step, index) => `<li><span class="step-number">${index + 1}</span><span>${step}</span></li>`).join("")}
        </ol>
      </div>

      <div class="example-box">
        <p class="box-label">Contoh cepat</p>
        <p>${lesson.example}</p>
      </div>

      <section class="quiz-box" aria-labelledby="quiz-title">
        <h3 id="quiz-title">Coba satu soal</h3>
        <p class="quiz-prompt">${lesson.quiz.prompt}</p>
        <div class="answer-list">
          ${lesson.quiz.choices.map((choice, index) => `
            <button class="answer-choice" type="button" data-option="${index}">${choice}</button>
          `).join("")}
        </div>
        <p class="feedback" id="quiz-feedback" role="status" aria-live="polite"></p>
        <div class="quiz-actions">
          <button class="button button-secondary" id="hint-button" type="button">Kasih petunjuk</button>
        </div>
        <button class="button button-primary complete-button" id="complete-button" type="button" hidden>
          Tandai misi selesai ✓
        </button>
      </section>
    </article>
  `;

  lessonContent.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => checkAnswer(Number(button.dataset.option)));
  });
  lessonContent.querySelector("#hint-button").addEventListener("click", showHint);
  lessonContent.querySelector("#complete-button").addEventListener("click", completeLesson);
  lessonContent.querySelector("h1").focus({ preventScroll: true });
  lessonView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function checkAnswer(selectedIndex) {
  const feedback = lessonContent.querySelector("#quiz-feedback");
  const choices = lessonContent.querySelectorAll("[data-option]");
  choices.forEach((choice) => choice.classList.remove("is-wrong"));

  if (selectedIndex === activeLesson.quiz.answer) {
    answeredCorrectly = true;
    choices.forEach((choice) => {
      choice.disabled = true;
      if (Number(choice.dataset.option) === selectedIndex) {
        choice.classList.add("is-correct");
      }
    });
    feedback.textContent = activeLesson.quiz.explain;
    feedback.className = "feedback is-correct";
    lessonContent.querySelector("#complete-button").hidden = false;
  } else {
    const selectedChoice = lessonContent.querySelector(`[data-option="${selectedIndex}"]`);
    selectedChoice.classList.add("is-wrong");
    feedback.textContent = "Belum tepat, tapi nggak apa-apa. Coba lagi atau minta petunjuk.";
    feedback.className = "feedback is-wrong";
  }
}

function showHint() {
  const feedback = lessonContent.querySelector("#quiz-feedback");
  feedback.textContent = activeLesson.quiz.hint;
  feedback.className = "feedback";
}

function completeLesson() {
  if (!answeredCorrectly || !activeLesson) {
    return;
  }

  completedLessons.add(activeLesson.id);
  const saved = saveProgress();
  renderProgress();
  if (!saved) {
    progressMessage.textContent = "Progres untuk sesi ini tersimpan, tapi belum bisa disimpan di perangkat.";
  }
  renderCards();
  lessonContent.querySelector("#complete-button").textContent = "Misi selesai ✓";
  lessonContent.querySelector("#complete-button").disabled = true;
}

document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!window.confirm("Hapus semua progres misi yang sudah selesai?")) {
    return;
  }

  completedLessons.clear();
  const saved = saveProgress();
  renderProgress();
  renderCards();

  if (saved) {
    progressMessage.textContent = "Progres dihapus. Pilih satu misi untuk mulai lagi.";
  } else {
    progressMessage.textContent = "Progres sesi dihapus, tetapi penyimpanan perangkat tidak bisa diperbarui.";
  }
});

activeFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    activeFilterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderCards();
  });
});

lessonSearch.addEventListener("input", () => {
  searchQuery = lessonSearch.value.trim().toLocaleLowerCase("id");
  renderCards();
});

gradeFilter.addEventListener("change", () => {
  activeGrade = gradeFilter.value;
  renderCards();
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-id]");
  if (!card) {
    return;
  }
  const lesson = lessons.find((item) => item.id === card.dataset.id);
  if (lesson) {
    renderLesson(lesson);
  }
});

document.querySelector("#back-button").addEventListener("click", () => {
  activeLesson = null;
  lessonView.hidden = true;
  catalog.hidden = false;
  document.querySelector(".progress-section").hidden = false;
  document.querySelector(".kind-note").hidden = false;
  catalog.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#header-total").textContent = String(lessons.length);
renderProgress();
renderCards();
