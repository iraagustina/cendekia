/* CENDEKIA: bahan bersama untuk semua berkas materi. */
window.MATERI = [];
// Subkompetensi menurut Peraturan Kepala BSKAP Nomor 047/H/AN/2025, Bahasa Indonesia SMP/MTs.
window.SUBKOMPETENSI = {
  T1: 'Mengidentifikasi penggunaan istilah dalam berbagai bidang',
  T2: 'Mengidentifikasi objek dan/atau latar berdasarkan kosakata yang digunakan',
  T3: 'Mengidentifikasi informasi penting yang tersurat dalam teks',
  T4: 'Menyusun kerangka atau bagan berdasarkan bagian-bagian penting dalam teks',
  I1: 'Menyimpulkan ide pokok, gagasan pendukung, tokoh, peristiwa, latar, dan/atau nilai-nilai',
  I2: 'Menjelaskan kelogisan hubungan antarperistiwa, antargagasan, dan/atau antarinformasi',
  I3: 'Memprediksi peristiwa dalam teks',
  I4: 'Menjelaskan bahasa kias dan citraan yang digunakan dalam teks fiksi',
  E1: 'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari',
  E2: 'Menilai kesesuaian dan/atau keakuratan unsur, kebahasaan, atau isi',
  E3: 'Menyimpulkan respons emosional terhadap unsur teks fiksi',
  K1: 'Membedakan kata baku dan tidak baku (KBBI)',
  K2: 'Menerapkan ejaan dan tanda baca (EYD Edisi V)',
  K3: 'Mengenali dan memperbaiki kalimat efektif'
};
/* Penulis soal ringkas: teks, subkompetensi, bentuk, pertanyaan, pilihan, kunci (mulai dari 0), alasan tiap pilihan,
 * cara menemukan jawaban, langkah yang perlu dibaca ulang, lalu tambahan (kat untuk kategori, kiri untuk jodoh). */
window.buatSoal = (s, sk, j, t, o, k, u, b, r, x) => Object.assign({ s, a: sk[0], sk, j, t, o, k, u, b, r }, x);

/* CENDEKIA: isi materi Teks Laporan Hasil Observasi.
 * Berkas ini hanya berisi data. Tampilannya diatur materi.js, jadi materi lain cukup memakai susunan yang sama.
 * Di bacaan, [[kata|kunci]] menandai kata yang bisa diketuk; penjelasannya ada di "catatan". */
window.MATERI.push({
  id: 'lho',
  judul: 'Teks Laporan Hasil Observasi',
  ringkas: 'Belajar menulis dan membaca laporan berdasarkan hal yang benar-benar diamati, ditemani kunang-kunang di tepi sawah.',
  langkah: [
    {
      id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Laporan Hasil Observasi',
      blok: [
        { jenis: 'teks', isi: 'Pernahkah kamu memperhatikan kunang-kunang di malam hari? Kalau kamu mencatat bentuk tubuhnya, warnanya, dan waktu munculnya, lalu menyusun catatan itu dengan rapi, kamu sudah membuat **laporan hasil observasi**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: [
          'membedakan hasil pengamatan dari pendapat pribadi,',
          'mengenali tiga bagian penyusun teks laporan hasil observasi,',
          'menemukan ciri bahasanya di dalam teks,',
          'menarik simpulan dari isi teks dan tabel data.' ] }
      ]
    },
    {
      id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks laporan hasil observasi?',
      blok: [
        { jenis: 'teks', isi: 'Teks laporan hasil observasi adalah teks yang menyajikan informasi tentang suatu objek **berdasarkan pengamatan**. Objeknya bisa hewan, tumbuhan, benda, tempat, atau peristiwa.\n\nIsinya harus **objektif**. Artinya, penulis menyampaikan fakta yang bisa dibuktikan, bukan perasaan atau dugaannya.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Fakta atau pendapat?', petunjuk: 'Pilih jawaban untuk setiap kalimat. Hanya fakta yang boleh masuk ke laporan.', pilihan: ['Fakta', 'Pendapat'], isi: [
          { t: 'Daun putri malu menutup ketika disentuh.', k: 0, b: 'Siapa pun bisa menyentuh daunnya dan melihat hasil yang sama.' },
          { t: 'Putri malu adalah tanaman paling lucu di halaman sekolah.', k: 1, b: 'Kata "paling lucu" bergantung pada perasaan tiap orang.' },
          { t: 'Suhu air kolam pada pukul 07.00 adalah 24 °C.', k: 0, b: 'Suhu bisa diukur dan diperiksa kembali dengan termometer.' },
          { t: 'Semua orang pasti senang melihat ikan di kolam itu.', k: 1, b: 'Kata "pasti senang" adalah dugaan. Tidak ada data yang membuktikannya.' } ] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan teks deskripsi', isi: [
          { n: 'Laporan hasil observasi', d: 'Membahas objek secara **umum**, yaitu kelompok atau jenisnya.', c: 'Kucing adalah mamalia pemakan daging. Hewan ini memiliki cakar yang dapat ditarik masuk.' },
          { n: 'Teks deskripsi', d: 'Menggambarkan satu objek **tertentu** agar pembaca seolah-olah melihatnya.', c: 'Si Belang, kucingku, berbulu selembut kapas. Matanya hijau dan selalu tampak mengantuk.' } ] }
      ]
    },
    {
      id: 'struktur', nama: 'Struktur', judul: 'Tiga bagian yang menyusun teks',
      blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Pernyataan umum', a: 'Pembuka', d: 'Memperkenalkan objek: pengertian, kelompok, atau gambaran umumnya. Biasanya ada di paragraf pertama.', c: 'Kelapa adalah tumbuhan yang termasuk dalam keluarga palem.' },
          { p: 'bagian', n: 'Deskripsi bagian', a: 'Isi', d: 'Menjelaskan objek satu per satu secara terperinci, misalnya bentuk tubuh, makanan, dan tempat hidup. Bagian ini bisa lebih dari satu paragraf.', c: 'Batang kelapa tumbuh lurus dan tidak bercabang.' },
          { p: 'tutup', n: 'Simpulan', a: 'Penutup', d: 'Merangkum hasil pengamatan. Beberapa teks menutupnya dengan manfaat objek, sehingga bagian ini juga disebut deskripsi manfaat.', c: 'Dengan demikian, hampir semua bagian kelapa dapat dimanfaatkan.' } ] },
        { jenis: 'susun', id: 'susun', judul: 'Susun paragrafnya', petunjuk: 'Ketuk paragraf sesuai urutan yang benar, mulai dari pembuka. Ketuk lagi untuk membatalkan.', acak: [2, 0, 3, 1], isi: [
          'Kelapa adalah tumbuhan yang termasuk dalam keluarga palem. Tumbuhan ini banyak ditemukan di daerah pantai tropis.',
          'Batang kelapa tumbuh lurus dan tidak bercabang. Tingginya dapat mencapai sekitar 30 meter.',
          'Di ujung batang tersebut tumbuh daun dan buah. Buahnya terdiri atas sabut, tempurung, dan daging buah.',
          'Dengan demikian, hampir semua bagian kelapa dapat dimanfaatkan, mulai dari batang sampai sabutnya.' ],
          bahas: 'Teks dibuka dengan pengertian kelapa. Frasa "batang tersebut" menunjukkan bahwa batang sudah dibahas pada paragraf sebelumnya. Frasa "dengan demikian" menandai simpulan.',
          bantu: 'Cari dulu kalimat yang memperkenalkan kelapa. Lalu perhatikan frasa "batang tersebut" dan "dengan demikian".' }
      ]
    },
    {
      id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali',
      blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kalimat definisi', d: 'Kalimat yang menjelaskan pengertian sesuatu. Cirinya memakai kata *adalah, merupakan,* atau *yaitu*.', c: 'Kunang-kunang **adalah** serangga.' },
          { n: 'Kata kerja penghubung objek', d: 'Menyatakan hubungan objek dengan kelompok atau bagiannya: *termasuk, terdiri atas, meliputi*. Nama lainnya kata kerja relasional.', c: 'Tubuhnya **terdiri atas** kepala, dada, dan perut.' },
          { n: 'Istilah teknis', d: 'Kata khusus dari bidang ilmu tertentu. Artinya sering dijelaskan langsung di dalam teks.', c: 'Peristiwa ini disebut **bioluminesensi**.' },
          { n: 'Kata kerja aktif', d: 'Menjelaskan perilaku atau kegiatan objek: *hidup, memangsa, bertelur*.', c: 'Larvanya **memangsa** siput.' },
          { n: 'Konjungsi', d: 'Kata penghubung yang merapikan hubungan gagasan: *sedangkan* untuk pertentangan, *sehingga* untuk akibat, *dengan demikian* untuk simpulan.', c: 'Banyak jenis mengisap nektar, **sedangkan** jenis lain tidak makan.' } ] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Kupu-kupu', z: 'serangga yang mengalami metamorfosis sempurna.', o: ['merupakan', 'karena', 'sehingga'], k: 0, b: 'Kalimat ini memberi pengertian, jadi memerlukan kata "merupakan".' },
          { a: 'Tubuh semut', z: 'kepala, dada, dan perut.', o: ['adalah', 'terdiri atas', 'sedangkan'], k: 1, b: '"Terdiri atas" menyebutkan bagian-bagian dari suatu objek.' },
          { a: 'Katak bertelur di air,', z: 'ayam bertelur di darat.', o: ['yaitu', 'termasuk', 'sedangkan'], k: 2, b: '"Sedangkan" mempertentangkan dua hal yang berbeda.' } ] }
      ]
    },
    {
      id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Kunang-Kunang',
      blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Kunang-Kunang', sumber: 'Teks disusun untuk CENDEKIA. Rujukan fakta: National Geographic dan Wikipedia.',
          isi: [
            { p: 'umum', n: 'Pernyataan umum', b: 'Paragraf ini memperkenalkan kunang-kunang: pengertian, kelompok, dan tempat hidupnya.', t: 'Kunang-kunang [[adalah|adalah]] serangga yang [[termasuk|termasuk]] dalam ordo [[Coleoptera|coleoptera]], yaitu kelompok kumbang. Di dunia terdapat lebih dari 2.400 jenis kunang-kunang. Serangga ini banyak ditemukan di tempat yang hangat dan lembap, misalnya sawah, tepi sungai, dan hutan bakau.' },
            { p: 'bagian', n: 'Deskripsi bagian: tubuh dan cahaya', b: 'Paragraf ini merinci bagian tubuh dan cara kunang-kunang menghasilkan cahaya.', t: 'Tubuh kunang-kunang [[terdiri atas|terdiri]] kepala, dada, dan perut. Pada umumnya, organ cahaya terletak di bagian bawah perut. Di dalam organ itu, zat yang disebut lusiferin bereaksi dengan oksigen [[sehingga|sehingga]] menghasilkan cahaya. Warnanya bisa kuning, hijau, atau merah pucat. Peristiwa ini disebut [[bioluminesensi|biolum]]. Cahaya tersebut hampir tidak menghasilkan panas.' },
            { p: 'bagian', n: 'Deskripsi bagian: daur hidup dan makanan', b: 'Paragraf ini masih termasuk isi, tetapi membahas sisi lain dari objek, yaitu daur hidup dan makanannya.', t: 'Kunang-kunang mengalami metamorfosis sempurna, yaitu telur, larva, pupa, dan dewasa. Telurnya menetas setelah tiga sampai empat minggu. Larva kunang-kunang [[memangsa|memangsa]] siput dan cacing. Setelah dewasa, banyak jenis mengisap nektar, [[sedangkan|sedangkan]] beberapa jenis lain tidak makan sama sekali. Kunang-kunang dewasa berkedip untuk menarik pasangan.' },
            { p: 'tutup', n: 'Simpulan', b: 'Paragraf ini memuat manfaat kunang-kunang, lalu merangkum hal yang penting bagi kehidupannya.', t: 'Kunang-kunang bermanfaat bagi lingkungan karena larvanya ikut mengendalikan jumlah siput. Namun, lampu yang terlalu terang pada malam hari dapat mengganggu isyarat cahayanya. [[Dengan demikian|demikian]], sawah dan tepi sungai yang lembap serta gelap penting bagi kehidupan serangga ini.' } ],
          catatan: {
            adalah: ['adalah', 'Penanda kalimat definisi. Kata ini menghubungkan objek dengan pengertiannya.'],
            termasuk: ['termasuk', 'Kata kerja relasional. Menyatakan bahwa objek menjadi anggota suatu kelompok.'],
            coleoptera: ['Coleoptera', 'Istilah teknis dari biologi. Artinya langsung dijelaskan sesudahnya: kelompok kumbang.'],
            terdiri: ['terdiri atas', 'Kata kerja relasional. Menyebutkan bagian-bagian penyusun objek.'],
            sehingga: ['sehingga', 'Konjungsi yang menyatakan akibat. Reaksi lusiferin dan oksigen mengakibatkan munculnya cahaya.'],
            biolum: ['bioluminesensi', 'Istilah teknis. Artinya kemampuan makhluk hidup menghasilkan cahaya sendiri.'],
            memangsa: ['memangsa', 'Kata kerja aktif. Menjelaskan perilaku larva.'],
            sedangkan: ['sedangkan', 'Konjungsi pertentangan. Membandingkan dua kelompok yang makanannya berbeda.'],
            demikian: ['Dengan demikian', 'Konjungsi penanda simpulan. Biasanya muncul di bagian penutup.'] } }
      ]
    },
    {
      id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true,
      versi: 2, // naikkan bila soal berubah, supaya jawaban lama di perangkat tidak tertukar
      stimulus: {
        a: { judul: 'Cacing Tanah', sumber: 'Teks disusun untuk CENDEKIA', isi: [
          'Cacing tanah adalah hewan tanpa tulang belakang. Hewan ini termasuk dalam filum Annelida. Annelida merupakan kelompok cacing dengan tubuh bersegmen. Cacing tanah menyukai tempat lembap dan teduh. Kebun, sawah, dan hutan menjadi tempat hidupnya.',
          'Tubuh cacing tanah berbentuk silinder memanjang. Tubuhnya tersusun atas banyak segmen seperti cincin. Hampir setiap segmen memiliki rambut kaku bernama seta. Seta mencengkeram tanah dan membantu cacing bergerak. Berbeda dengan ular, cacing tanah tidak memiliki paru-paru. Oksigen masuk ke tubuhnya melalui kulit. Kulit itu harus selalu basah oleh lendir. Panas matahari dapat mengeringkan lendir tersebut.',
          'Cacing tanah lebih aktif pada malam hari. Udara malam lebih lembap daripada udara siang. Pada siang hari, hewan ini bersembunyi dalam tanah. Makanannya adalah daun gugur dan sisa tumbuhan busuk. Cacing menelan makanan itu bersama butiran tanah. Sisa pencernaannya keluar sebagai kotoran bernama kascing. Kascing mengandung unsur hara bagi tumbuhan. Akar tumbuhan mudah menyerap unsur hara tersebut.',
          'Selain itu, cacing tanah menggemburkan lahan pertanian. Cacing menggali lubang kecil di dalam tanah. Air dan udara masuk melalui lubang tersebut. Tanah menjadi gembur dan akar tumbuh lebih mudah. Namun, jumlah cacing tanah dapat berkurang. Penggunaan pestisida berlebihan menjadi salah satu penyebabnya. Dengan demikian, petani perlu menjaga cacing tanah di lahannya. Mereka dapat memulainya dengan mengurangi pestisida.' ] },
        b: { judul: 'Sampah di Kantin Sekolah', sumber: 'Teks dan data contoh, disusun untuk CENDEKIA', isi: [
          'Kantin sekolah merupakan tempat makan bagi warga sekolah. Siswa membeli makanan dan minuman di sana. Kantin juga menghasilkan sampah setiap hari. Jenis sampahnya beragam dan jumlahnya cukup banyak. Kelompok kami mengamati sampah kantin selama lima hari. Pengamatan berlangsung dari hari Senin sampai Jumat.',
          'Kami memisahkan sampah menjadi tiga jenis. Ketiganya adalah sisa makanan, plastik, dan kertas. Setiap jenis sampah dimasukkan ke kantong berbeda. Petugas kantin membantu kami mengumpulkan sampah. Kami menimbang kantong tersebut setiap pukul 13.00. Kami selalu memakai timbangan yang sama. Tabel berikut memuat hasil penimbangan kami.',
          { tabel: 'Berat sampah kantin (kilogram)', kepala: ['Hari', 'Sisa makanan', 'Plastik', 'Kertas'], baris: [['Senin', 4, 3, 1], ['Selasa', 4, 3, 1], ['Rabu', 5, 2, 1], ['Kamis', 4, 3, 1], ['Jumat', 3, 1, 1]] },
          'Sisa makanan berasal dari nasi, sayur, dan buah. Sampah plastik berupa gelas, sedotan, dan bungkus makanan. Sampah kertas berupa tisu dan kertas pembungkus. Berat sampah kertas selalu sama setiap hari. Sebaliknya, berat sampah plastik berubah pada hari tertentu.',
          'Kegiatan sekolah pada hari Jumat sedikit berbeda. Siswa membawa botol minum sendiri dari rumah. Mereka juga pulang lebih awal pada hari itu. Jam istirahat pun hanya berlangsung satu kali. Kantin tutup lebih cepat daripada hari lain.',
          'Sisa makanan dapat diolah menjadi pupuk kompos. Plastik dan kertas dapat dikirim ke bank sampah. Dengan demikian, sebagian besar sampah kantin masih berguna. Sampah itu perlu dipilah sejak dari kantin. Setiap warga sekolah sebaiknya ikut memilah sampah. Sekolah juga perlu menyediakan tiga tempat sampah berbeda.' ] }
      },
      // sk = subkompetensi menurut Peraturan Kepala BSKAP Nomor 047/H/AN/2025
      soal: [
        { s: 'a', a: 'T', j: 'pg', sk: 'Mengidentifikasi penggunaan istilah dalam berbagai bidang', t: 'Berdasarkan teks, seta membantu cacing tanah untuk ....', o: ['menyerap oksigen', 'bergerak di tanah', 'mencerna makanan', 'membasahi kulit'], k: [1], u: ['Oksigen masuk melalui kulit, bukan melalui seta.', 'Seta mencengkeram tanah, lalu cacing dapat bergerak maju.', 'Teks tidak menghubungkan seta dengan pencernaan makanan.', 'Kulit cacing dibasahi oleh lendir, bukan oleh seta.'], b: 'Cari kata "seta" di paragraf 2, lalu baca kalimat sesudahnya.', r: 'bahasa' },
        { s: 'a', a: 'T', j: 'kategori', sk: 'Mengidentifikasi informasi penting yang tersurat dalam teks', t: 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', kat: ['Sesuai', 'Tidak sesuai'], o: ['Oksigen masuk ke tubuh cacing melalui kulit.', 'Cacing tanah lebih aktif pada siang hari.', 'Kascing mengandung unsur hara bagi tumbuhan.'], k: [0, 1, 0], u: ['Sesuai. Paragraf 2 menyebutkan bahwa oksigen masuk melalui kulit.', 'Tidak sesuai. Paragraf 3 menyebutkan bahwa cacing lebih aktif pada malam hari dan bersembunyi pada siang hari.', 'Sesuai. Pernyataan ini tertulis di paragraf 3.'], b: 'Cocokkan setiap pernyataan dengan kalimat di paragraf 2 dan 3.', r: 'contoh' },
        { s: 'a', a: 'T', j: 'jodoh', sk: 'Menyusun kerangka atau bagan berdasarkan bagian-bagian penting dalam teks', t: 'Lengkapi kerangka teks dengan menjodohkan setiap paragraf dan isinya!', kiri: ['Paragraf 1', 'Paragraf 2', 'Paragraf 3', 'Paragraf 4'], o: ['Waktu aktif dan makanan', 'Kelompok hewan dan tempat hidup', 'Manfaat bagi lahan pertanian', 'Bentuk tubuh dan cara bernapas'], k: [1, 3, 0, 2], u: ['Paragraf 1 menyebutkan filum Annelida serta kebun, sawah, dan hutan.', 'Paragraf 2 membahas segmen, seta, dan oksigen yang masuk melalui kulit.', 'Paragraf 3 membahas malam hari, daun gugur, dan kascing.', 'Paragraf 4 membahas tanah gembur dan peran cacing di lahan.'], b: 'Temukan hal yang paling banyak dibahas dalam setiap paragraf.', r: 'struktur' },
        { s: 'a', a: 'I', j: 'pg', sk: 'Menyimpulkan ide pokok, gagasan pendukung, tokoh, peristiwa, latar, dan/atau nilai-nilai', t: 'Apa ide pokok paragraf keempat?', o: ['Cara cacing tanah menggali lubang', 'Peran cacing tanah bagi lahan', 'Dampak pestisida bagi para petani', 'Kebutuhan air pada akar tumbuhan'], k: [1], u: ['Ini hanya rincian. Lubang disebut untuk menjelaskan cara cacing menggemburkan tanah.', 'Lubang, tanah gembur, dan ajakan menjaga cacing semuanya mendukung gagasan ini.', 'Teks membahas dampak pestisida bagi jumlah cacing, bukan bagi petani.', 'Air disebut sebagai rincian. Kebutuhan air pada akar tidak dibahas.'], b: 'Ide pokok mencakup seluruh isi paragraf, bukan satu rincian saja.', r: 'struktur' },
        { s: 'a', a: 'T', j: 'isian', sk: 'Mengidentifikasi penggunaan istilah dalam berbagai bidang', t: 'Apa istilah untuk kotoran cacing tanah?', k: ['kascing'], u: ['Jangan tertukar dengan seta, yaitu rambut kaku, atau lendir, yaitu cairan yang membasahi kulit.'], b: 'Paragraf 3 menyebutkan bahwa sisa pencernaan cacing keluar sebagai kotoran bernama kascing.', r: 'bahasa' },
        { s: 'a', a: 'I', j: 'pg', sk: 'Memprediksi peristiwa dalam teks', t: 'Seekor cacing tanah terjebak di lantai semen yang panas. Apa yang paling mungkin terjadi pada cacing tersebut?', o: ['Kulitnya mengering dan oksigen sulit masuk.', 'Setanya memanjang dan gerakannya makin cepat.', 'Lendirnya bertambah dan tubuhnya makin lembap.', 'Paru-parunya bekerja dan napasnya tetap lancar.'], k: [0], u: ['Panas mengeringkan lendir, padahal oksigen masuk melalui kulit yang basah.', 'Teks tidak menyebutkan bahwa seta dapat memanjang karena panas.', 'Ini berlawanan dengan teks. Panas matahari mengeringkan lendir.', 'Cacing tanah tidak memiliki paru-paru.'], b: 'Hubungkan informasi tentang oksigen, kulit yang basah, dan panas di paragraf 2.', r: 'contoh' },
        { s: 'a', a: 'I', j: 'pgk', sk: 'Menjelaskan kelogisan hubungan antarperistiwa, antargagasan, dan/atau antarinformasi', t: 'Apa saja akibat yang mungkin terjadi jika cacing tanah di suatu lahan berkurang? Pilihlah semua jawaban yang benar!', o: ['Air lebih sulit masuk ke dalam tanah.', 'Akar lebih mudah tumbuh di dalam tanah.', 'Kascing di lahan tersebut makin sedikit.', 'Unsur hara di lahan tersebut bertambah.'], k: [0, 2], u: ['Lubang cacing menjadi jalan masuk air. Lubangnya berkurang jika cacing berkurang.', 'Akar tumbuh lebih mudah di tanah gembur. Tanpa cacing, tanah justru kurang gembur.', 'Kascing adalah kotoran cacing. Jumlahnya berkurang jika cacing berkurang.', 'Kascing mengandung unsur hara. Jika kascing berkurang, unsur hara tidak bertambah karenanya.'], b: 'Cari manfaat cacing di paragraf 3 dan 4, lalu bayangkan jika manfaat itu berkurang.', r: 'contoh' },
        { s: 'b', a: 'I', j: 'pg', sk: 'Menjelaskan kelogisan hubungan antarperistiwa, antargagasan, dan/atau antarinformasi', t: 'Bagaimana perbandingan berat ketiga jenis sampah selama lima hari pengamatan?', o: ['Kertas paling berat, sisa makanan paling ringan.', 'Plastik paling berat, kertas paling ringan.', 'Sisa makanan paling berat, plastik paling ringan.', 'Sisa makanan paling berat, kertas paling ringan.'], k: [3], u: ['Terbalik. Kertas hanya 5 kilogram, sedangkan sisa makanan 20 kilogram.', 'Kertas memang paling ringan, tetapi plastik hanya 12 kilogram, lebih ringan daripada sisa makanan.', 'Sisa makanan memang paling berat, tetapi yang paling ringan adalah kertas, bukan plastik.', 'Sisa makanan 20 kilogram, plastik 12 kilogram, dan kertas 5 kilogram.'], b: 'Jumlahkan setiap kolom dalam tabel, lalu bandingkan hasilnya.', r: 'contoh' },
        { s: 'b', a: 'E', j: 'pgk', sk: 'Menilai kesesuaian dan/atau keakuratan unsur, kebahasaan, atau isi', t: 'Rani menyimpulkan, "Kegiatan membawa botol minum berhasil mengurangi sampah plastik." Alasan apa saja yang menunjukkan bahwa simpulan Rani belum cukup kuat? Pilihlah semua jawaban yang benar!', o: ['Siswa pulang lebih awal pada hari yang sama.', 'Sampah selalu ditimbang pada pukul 13.00.', 'Kegiatan itu baru diamati pada satu hari.', 'Sampah plastik pada hari Jumat paling ringan.'], k: [0, 2], u: ['Sampah bisa berkurang karena siswa lebih sebentar di sekolah, jadi belum tentu karena botol minum.', 'Waktu penimbangan yang tetap membuat data lebih adil. Hal ini tidak melemahkan simpulan Rani.', 'Satu hari pengamatan terlalu sedikit untuk membuktikan keberhasilan kegiatan.', 'Data ini benar, tetapi justru mendukung simpulan Rani.'], b: 'Tanyakan dua hal: apakah ada penyebab lain, dan apakah datanya sudah cukup?', r: 'pengertian' },
        { s: 'b', a: 'E', j: 'kategori', sk: 'Menilai kesesuaian dan/atau keakuratan unsur, kebahasaan, atau isi', t: 'Tentukan Fakta atau Pendapat untuk setiap kalimat berikut!', kat: ['Fakta', 'Pendapat'], o: ['Kami menimbang kantong tersebut setiap pukul 13.00.', 'Setiap warga sekolah sebaiknya ikut memilah sampah.', 'Berat sampah kertas selalu sama setiap hari.'], k: [0, 1, 0], u: ['Fakta. Waktu penimbangan dapat diperiksa pada catatan pengamatan.', 'Pendapat. Kata "sebaiknya" menandai saran penulis.', 'Fakta. Tabel menunjukkan 1 kilogram kertas setiap hari.'], b: 'Fakta dapat diperiksa kebenarannya, sedangkan pendapat berisi penilaian atau saran.', r: 'pengertian' }
      ]
    }
  ]
});

/* CENDEKIA: isi materi Teks Deskripsi. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'des', judul: 'Teks Deskripsi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Deskripsi', blok: [
        { jenis: 'teks', isi: 'Bayangkan kamu bercerita tentang rumah nenekmu kepada teman yang belum pernah ke sana. Kamu menyebut warna dindingnya, bau masakan dari dapur, dan suara ayam di halaman. Jika temanmu seolah-olah ikut berada di sana, kamu berhasil membuat **teks deskripsi**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['membedakan kalimat deskripsi dari kalimat biasa,', 'mengenali tiga bagian penyusun teks deskripsi,', 'menemukan kata yang melibatkan pancaindra,', 'menilai apakah sebuah gambaran sudah jelas bagi pembaca.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks deskripsi?', blok: [
        { jenis: 'teks', isi: 'Teks deskripsi adalah teks yang menggambarkan satu objek **secara terperinci**. Objeknya bisa orang, hewan, benda, atau tempat.\n\nTujuannya agar pembaca seolah-olah **melihat, mendengar, atau merasakan** sendiri objek itu.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Menggambarkan atau tidak?', petunjuk: 'Pilih "Deskripsi" jika kalimat membuatmu bisa membayangkan objeknya.', pilihan: ['Deskripsi', 'Bukan'], isi: [
          { t: 'Dinding dapur Nenek menghitam oleh asap kayu bakar.', k: 0, b: 'Kamu bisa membayangkan warna dinding dan penyebabnya.' },
          { t: 'Nenek pindah ke rumah itu pada tahun 1980.', k: 1, b: 'Kalimat ini memberi informasi waktu, bukan gambaran objek.' },
          { t: 'Aroma jahe hangat memenuhi ruang tamu.', k: 0, b: 'Kata "aroma" dan "hangat" melibatkan indra penciuman dan peraba.' },
          { t: 'Tutuplah pintu sebelum kamu pergi.', k: 1, b: 'Kalimat ini berisi perintah, jadi lebih cocok untuk teks prosedur.' }] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan laporan hasil observasi', isi: [
          { n: 'Teks deskripsi', d: 'Menggambarkan satu objek **tertentu**. Kesan penulis boleh muncul.', c: 'Beringin di alun-alun itu berdiri gagah. Akarnya menjuntai seperti tirai tua.' },
          { n: 'Laporan hasil observasi', d: 'Membahas objek secara **umum** dan harus objektif.', c: 'Beringin adalah pohon besar yang memiliki akar gantung.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Tiga bagian yang menyusun teks', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Gambaran umum', a: 'Pembuka', d: 'Mengenalkan objek: nama, letak, atau kesan pertama. Bagian ini juga disebut identifikasi.', c: 'Rumah Nenek berdiri di tepi kebun mangga.' },
          { p: 'bagian', n: 'Deskripsi bagian', a: 'Isi', d: 'Merinci objek satu per satu, misalnya dari depan ke belakang atau dari yang terlihat ke yang terdengar.', c: 'Teras depannya berlantai semen merah yang selalu mengilap.' },
          { p: 'tutup', n: 'Kesan', a: 'Penutup', d: 'Menyampaikan kesan atau simpulan penulis tentang objek. Tidak semua teks deskripsi memiliki bagian ini.', c: 'Di rumah itu, waktu terasa berjalan lebih pelan.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun paragrafnya', petunjuk: 'Ketuk paragraf sesuai urutan yang benar, mulai dari pembuka. Ketuk lagi untuk membatalkan.', acak: [3, 1, 0, 2], isi: [
          'Kucingku bernama Moci. Ia kutemukan di depan pasar dua tahun lalu.',
          'Bulu Moci tebal dan berwarna abu-abu. Di dahinya ada belang putih berbentuk bintang.',
          'Selain bulunya, matanya juga menarik. Matanya bulat dan berwarna kuning terang.',
          'Setiap kali Moci mendengkur di pangkuanku, rasa lelahku hilang.'],
          bahas: 'Teks dibuka dengan nama kucing. Frasa "selain bulunya" menunjukkan bahwa bulu sudah dibahas sebelumnya. Kalimat terakhir berisi kesan penulis.', bantu: 'Cari kalimat yang mengenalkan nama kucing. Lalu perhatikan frasa "selain bulunya".' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kata pancaindra', d: 'Kata yang melibatkan penglihatan, pendengaran, penciuman, pengecapan, atau perabaan.', c: 'Lantainya **dingin** dan **licin**.' },
          { n: 'Kata sifat', d: 'Menerangkan keadaan benda atau orang: *tebal, bulat, ramah, sejuk*.', c: 'Senyumnya **hangat**.' },
          { n: 'Kata khusus', d: 'Kata yang artinya lebih sempit sehingga gambarannya lebih jelas. *Melati* lebih khusus daripada *bunga*.', c: 'Ia menanam **melati** di dekat pagar.' },
          { n: 'Majas perbandingan', d: 'Membandingkan dua hal agar mudah dibayangkan. Penandanya antara lain *seperti, bagai,* dan *menyerupai*.', c: 'Awan itu **seperti** gulungan kapas.' },
          { n: 'Keterangan tempat', d: 'Menunjukkan letak bagian objek: *di depan, di sudut, di sebelah kiri*.', c: '**Di sudut** ruangan ada kursi goyang.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang membuat gambarannya paling jelas.', isi: [
          { a: 'Kakek duduk di', z: 'dekat jendela.', o: ['benda', 'kursi rotan', 'sesuatu'], k: 1, b: '"Kursi rotan" adalah kata khusus, jadi pembaca langsung bisa membayangkannya.' },
          { a: 'Suara hujan di atap seng', z: 'ribuan kerikil jatuh.', o: ['terdengar seperti', 'adalah akibat', 'terletak di'], k: 0, b: 'Kata "seperti" membandingkan suara hujan dengan suara kerikil.' },
          { a: 'Kuah sotonya terasa', z: 'di lidah.', o: ['bulat', 'nyaring', 'gurih'], k: 2, b: '"Gurih" sesuai dengan indra pengecapan. "Bulat" untuk penglihatan, "nyaring" untuk pendengaran.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Rumah Nenek', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Rumah Nenek', sumber: 'Teks disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Gambaran umum', b: 'Paragraf ini mengenalkan objek dan letaknya.', t: 'Rumah Nenek berdiri di tepi kebun. Rumah itu kecil, tetapi halamannya luas. Dindingnya berwarna [[biru muda|biru]] dan atapnya dari genting merah.' },
          { p: 'bagian', n: 'Deskripsi bagian: halaman', b: 'Paragraf ini merinci halaman, yaitu bagian pertama yang terlihat.', t: '[[Di sebelah kanan|kanan]] halaman tumbuh [[pohon mangga|mangga]] yang rindang. Buahnya bergelantungan [[seperti lampion hijau|lampion]]. Setiap pagi, ayam-ayam Nenek [[berkokok|kokok]] di bawahnya.' },
          { p: 'bagian', n: 'Deskripsi bagian: dapur', b: 'Paragraf ini berpindah ke bagian lain, yaitu dapur.', t: 'Dapur Nenek berada di belakang rumah. Lantainya masih tanah dan terasa [[sejuk|sejuk]] di telapak kaki. [[Aroma kayu manis|aroma]] selalu tercium dari panci tuanya.' },
          { p: 'tutup', n: 'Kesan', b: 'Paragraf ini menyampaikan perasaan penulis tentang rumah itu.', t: 'Tidak ada barang mewah di rumah itu. Namun, setiap sudutnya terasa [[ramah|ramah]]. Aku selalu ingin kembali ke sana.' }],
          catatan: { biru: ['biru muda', 'Kata yang melibatkan indra penglihatan. Menyebut warna membuat gambaran lebih jelas.'], kanan: ['Di sebelah kanan', 'Keterangan tempat. Membantu pembaca membayangkan letak benda.'], mangga: ['pohon mangga', 'Kata khusus. Lebih jelas daripada kata "pohon" saja.'], lampion: ['seperti lampion hijau', 'Majas perbandingan. Buah mangga dibandingkan dengan lampion yang bergantung.'], kokok: ['berkokok', 'Kata yang melibatkan indra pendengaran.'], sejuk: ['sejuk', 'Kata yang melibatkan indra peraba.'], aroma: ['Aroma kayu manis', 'Frasa yang melibatkan indra penciuman.'], ramah: ['ramah', 'Kata sifat yang biasanya untuk manusia. Di sini rumah digambarkan seolah-olah manusia.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Perpustakaan Kecil Bu Ratna', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Di ujung gang itu berdiri sebuah perpustakaan kecil. Perpustakaan itu milik seorang pensiunan guru bernama Bu Ratna. Bangunannya hanya sebesar satu ruang kelas. Dinding luarnya berwarna hijau daun. Papan kayu bertuliskan "Rumah Baca" tergantung di atas pintu.',
            'Rak kayu setinggi dada berjajar di dalam ruangan. Buku cerita memenuhi rak di sebelah kiri. Buku pengetahuan mengisi rak di sebelah kanan. Setiap punggung buku diberi label berwarna. Label merah menandai buku untuk anak kecil. Label biru menandai buku untuk remaja. Bau kertas lama bercampur dengan wangi kayu.',
            'Tikar pandan terhampar di tengah ruangan. Bantal bulat tersusun rapi di atasnya. Cahaya matahari masuk melalui dua jendela besar. Tirai putih bergerak pelan tertiup angin. Suara yang terdengar hanya gesekan lembar buku. Sesekali, anak kecil tertawa sambil menutup mulutnya.',
            'Di sudut belakang terdapat meja kayu tua. Bu Ratna biasa duduk di sana setiap sore. Rambutnya putih dan senyumnya selalu hangat. Ia memakai kacamata bulat berbingkai cokelat. Sebuah buku catatan tebal terbuka di hadapannya. Ia mencatat nama peminjam dengan tulisan tegak bersambung.',
            'Menjelang magrib, lampu kuning mulai dinyalakan. Ruangan itu tampak seperti kotak cahaya di ujung gang. Anak-anak pulang dengan buku di pelukan mereka. Perpustakaan itu memang kecil dan sangat sederhana. Namun, semua orang merasa betah berada di sana.'] },
          b: { judul: 'Pagi di Pantai Karang Putih', sumber: 'Teks rekaan, disusun untuk CENDEKIA', isi: [
            'Pagi baru saja tiba di Pantai Karang Putih. Langit masih berwarna ungu dan jingga. Matahari muncul perlahan dari balik laut. Cahayanya membuat permukaan air berkilau keemasan. Udara terasa dingin dan beraroma garam.',
            'Pasir pantai ini putih dan sangat halus. Butirannya terasa lembut seperti tepung di telapak kaki. Airnya jernih dan dasarnya terlihat jelas. Ombak kecil datang dan pergi tanpa henti. Buihnya meninggalkan garis tipis di atas pasir. Kepiting mungil berlari ke lubang persembunyiannya. Jejak kakinya membentuk titik-titik kecil.',
            'Di sebelah timur berdiri sebuah karang besar. Karang itu berwarna putih kekuningan. Bentuknya menyerupai kapal dengan layar terkembang. Lumut hijau menempel pada bagian bawahnya. Air laut memukul karang dengan suara berdebur. Percikannya terasa sejuk di wajah pengunjung.',
            'Di sebelah barat terdapat kampung nelayan. Perahu warna-warni berjajar di tepi pantai. Para nelayan baru pulang dari laut. Mereka menurunkan ikan dan melipat jaring bersama-sama. Ibu-ibu menunggu dengan ember di tangan. Suara tawar-menawar terdengar ramai dan akrab. Bau ikan segar bercampur dengan asap kayu bakar.',
            'Matahari terus naik dan langit menjadi biru. Pohon kelapa bergoyang mengikuti arah angin. Burung camar terbang rendah di atas perahu. Pengunjung mulai berdatangan dan menggelar tikar. Anak-anak berlari mengejar ombak sambil tertawa. Pantai ini tenang pada pagi buta. Setelah itu, pantai berubah menjadi ramai dan hangat.'] } },
        soal: [
          q('a', 'T2', 'pg', 'Kalimat mana yang menggambarkan hasil indra penciuman?', ['Tirai putih bergerak pelan tertiup angin.', 'Bau kertas lama bercampur dengan wangi kayu.', 'Suara yang terdengar hanya gesekan lembar buku.', 'Cahaya matahari masuk melalui dua jendela besar.'], [1], ['Gerakan tirai ditangkap oleh mata, jadi termasuk indra penglihatan.', 'Kata "bau" dan "wangi" berhubungan dengan hidung.', 'Kata "suara" berhubungan dengan indra pendengaran.', 'Cahaya ditangkap oleh indra penglihatan.'], 'Tentukan alat indra yang dipakai untuk setiap kalimat.', 'bahasa'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Label biru menandai buku untuk remaja.', 'Buku pengetahuan berada di rak sebelah kiri.', 'Bu Ratna dahulu bekerja sebagai guru.'], [0, 1, 0], ['Sesuai. Paragraf 2 menyebutkan fungsi label biru.', 'Tidak sesuai. Rak sebelah kiri berisi buku cerita, sedangkan buku pengetahuan ada di sebelah kanan.', 'Sesuai. Paragraf 1 menyebut Bu Ratna sebagai pensiunan guru.'], 'Cocokkan setiap pernyataan dengan paragraf 1 dan 2.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi kerangka teks dengan menjodohkan setiap paragraf dan isinya!', ['Meja dan sosok Bu Ratna', 'Rak dan koleksi buku', 'Letak dan bentuk bangunan', 'Tempat membaca dan suasananya'], [2, 1, 3, 0], ['Paragraf 1 menyebut ujung gang, warna dinding, dan papan nama.', 'Paragraf 2 membahas rak, jenis buku, dan label.', 'Paragraf 3 membahas tikar, bantal, cahaya, dan suara.', 'Paragraf 4 membahas meja tua serta penampilan Bu Ratna.'], 'Temukan objek yang paling banyak digambarkan dalam setiap paragraf.', 'struktur', { kiri: ['Paragraf 1', 'Paragraf 2', 'Paragraf 3', 'Paragraf 4'] }),
          q('a', 'I1', 'pg', 'Apa ide pokok paragraf ketiga?', ['Suasana nyaman di ruang baca', 'Ukuran jendela di ruang baca', 'Cara menata bantal dan tikar', 'Aturan berbicara di ruang baca'], [0], ['Tikar, bantal, cahaya, dan suara yang tenang mendukung gagasan ini.', 'Jendela hanya satu rincian dan ukurannya tidak dibahas khusus.', 'Teks menggambarkan bantal yang tersusun, bukan cara menatanya.', 'Teks tidak menyebutkan adanya aturan berbicara.'], 'Tanyakan apa kesamaan semua rincian dalam paragraf itu.', 'struktur'),
          q('a', 'T1', 'isian', 'Kata apa dalam paragraf pertama yang berarti orang yang sudah selesai masa kerjanya?', null, ['pensiunan'], ['Kata ini dipakai untuk menyebut Bu Ratna, mantan guru yang sudah purnatugas.'], 'Cari kata yang menerangkan pekerjaan Bu Ratna di paragraf 1.', 'contoh'),
          q('a', 'I1', 'pgk', 'Sifat Bu Ratna apa saja yang tergambar dalam teks? Pilihlah semua jawaban yang benar!', ['Ramah kepada pengunjung', 'Tegas memberi hukuman', 'Teliti mencatat peminjam', 'Gemar bercerita lucu'], [0, 2], ['Senyumnya selalu hangat, dan semua orang betah di sana.', 'Teks tidak menceritakan hukuman apa pun.', 'Ia menulis nama peminjam di buku catatan tebal.', 'Anak-anak memang tertawa, tetapi teks tidak menyebut Bu Ratna sebagai penyebabnya.'], 'Lihat tindakan dan penampilan Bu Ratna di paragraf 4.', 'contoh'),
          q('a', 'I2', 'pg', 'Apa tujuan yang paling mungkin dari pemberian label berwarna?', ['Rak kayu terlihat lebih rapi dan tinggi.', 'Jumlah buku cerita terus bertambah banyak.', 'Buku lama tidak berbau ketika dibaca.', 'Pembaca mudah menemukan buku sesuai usia.'], [3], ['Label ditempel di buku dan tidak mengubah tinggi rak.', 'Label tidak menambah jumlah buku.', 'Label tidak berhubungan dengan bau kertas.', 'Setiap warna menandai kelompok usia pembaca, yaitu anak kecil dan remaja.'], 'Hubungkan arti label merah dan label biru.', 'contoh'),
          q('b', 'E2', 'pg', 'Karang digambarkan "menyerupai kapal dengan layar terkembang". Mengapa perbandingan ini tepat dipakai?', ['Pembaca tertarik membeli sebuah kapal.', 'Pembaca mengetahui usia karang tersebut.', 'Pembaca mudah membayangkan bentuk karang.', 'Pembaca memahami cara nelayan berlayar.'], [2], ['Teks tidak mengajak pembaca membeli apa pun.', 'Usia karang tidak dibahas dalam teks.', 'Bentuk kapal sudah dikenal, sehingga bentuk karang lebih mudah dibayangkan.', 'Perbandingan itu tentang bentuk karang, bukan cara berlayar.'], 'Ingat tujuan teks deskripsi, lalu nilai fungsi perbandingan itu.', 'bahasa'),
          q('b', 'I2', 'pgk', 'Rincian apa saja yang mendukung gagasan bahwa pantai berubah menjadi ramai? Pilihlah semua jawaban yang benar!', ['Lumut hijau menempel di bawah karang.', 'Pengunjung datang dan menggelar tikar.', 'Cahaya membuat air berkilau keemasan.', 'Anak-anak berlari mengejar ombak.'], [1, 3], ['Rincian ini menggambarkan karang, bukan keramaian.', 'Pengunjung yang berdatangan membuat pantai ramai.', 'Rincian ini menggambarkan suasana saat matahari terbit.', 'Kegiatan anak-anak menunjukkan suasana yang hidup dan ramai.'], 'Cari rincian tentang orang dan kegiatannya di paragraf 5.', 'contoh'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Teks ini melibatkan penglihatan, penciuman, dan perabaan.', 'Teks ini menjelaskan langkah-langkah menangkap ikan.', 'Urutan waktu membantu pembaca merasakan perubahan suasana.'], [0, 1, 0], ['Tepat. Ada warna langit, aroma garam, dan pasir yang lembut.', 'Tidak tepat. Nelayan hanya digambarkan saat pulang dari laut.', 'Tepat. Teks bergerak dari pagi buta sampai matahari naik.'], 'Cari bukti di dalam teks untuk setiap penilaian.', 'pengertian', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Narasi. */
{
  const q = buatSoal, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'nar', judul: 'Teks Narasi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Narasi', blok: [
        { jenis: 'teks', isi: 'Seorang anak melepas perahu kertas ke sungai. Tiba-tiba, hujan turun deras dan perahunya hanyut. Apa yang terjadi selanjutnya? Rasa ingin tahumu itulah yang membuat **teks narasi** menarik untuk dibaca.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['mengenali rangkaian peristiwa dalam cerita,', 'membedakan orientasi, komplikasi, resolusi, dan koda,', 'menyimpulkan watak tokoh dari tindakan dan ucapannya,', 'memetik nilai yang sesuai dengan kehidupan sehari-hari.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks narasi?', blok: [
        { jenis: 'teks', isi: 'Teks narasi adalah teks yang **menceritakan rangkaian peristiwa** yang dialami tokoh. Peristiwanya saling berhubungan dan biasanya tersusun menurut waktu.\n\nNarasi bisa berupa khayalan, seperti cerita fantasi. Narasi juga bisa berdasarkan kejadian nyata, seperti kisah hidup seseorang.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Narasi atau bukan?', petunjuk: 'Pilih "Narasi" jika kalimat menceritakan peristiwa yang dialami tokoh.', pilihan: ['Narasi', 'Bukan'], isi: [
          { t: 'Bima berlari menembus hujan sambil memeluk perahu kertasnya.', k: 0, b: 'Ada tokoh, yaitu Bima, dan ada peristiwa yang ia alami.' },
          { t: 'Lipat kertas menjadi dua bagian yang sama besar.', k: 1, b: 'Kalimat ini berisi langkah, jadi termasuk teks prosedur.' },
          { t: 'Sungai adalah aliran air yang mengalir ke tempat lebih rendah.', k: 1, b: 'Kalimat ini memberi pengertian, bukan menceritakan peristiwa.' },
          { t: 'Setelah hujan reda, Bima menemukan perahunya di bawah jembatan.', k: 0, b: 'Kata "setelah" menunjukkan urutan peristiwa yang dialami tokoh.' }] },
        { jenis: 'banding', judul: 'Dua jenis narasi', isi: [
          { n: 'Narasi fiksi', d: 'Tokoh dan peristiwanya **rekaan**. Contohnya cerita pendek dan cerita fantasi.', c: 'Pohon tua itu membuka mata dan menyapa Tira.' },
          { n: 'Narasi nonfiksi', d: 'Tokoh dan peristiwanya **nyata**. Contohnya biografi dan catatan perjalanan.', c: 'R.A. Kartini lahir di Jepara pada 21 April 1879.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Bagian yang membangun cerita', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Orientasi', a: 'Awal', d: 'Mengenalkan tokoh, tempat, waktu, dan keadaan awal.', c: 'Sore itu, Bima bermain di tepi sungai belakang rumah.' },
          { p: 'puncak', n: 'Komplikasi', a: 'Masalah', d: 'Memunculkan masalah yang makin menegangkan sampai puncaknya.', c: 'Tiba-tiba, arus deras menyeret perahunya.' },
          { p: 'bagian', n: 'Resolusi', a: 'Penyelesaian', d: 'Menunjukkan cara masalah diselesaikan.', c: 'Seorang nelayan menolong Bima mengambil perahu itu.' },
          { p: 'tutup', n: 'Koda', a: 'Akhir', d: 'Berisi pelajaran atau perubahan pada tokoh. Tidak semua cerita memilikinya.', c: 'Sejak itu, Bima selalu melihat langit sebelum bermain.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun ceritanya', petunjuk: 'Ketuk paragraf sesuai urutan peristiwa. Ketuk lagi untuk membatalkan.', acak: [1, 3, 0, 2], isi: [
          'Dini menyiapkan kue untuk ulang tahun ibunya. Ia bangun sebelum matahari terbit.',
          'Ketika Dini membuka oven, kue itu sudah gosong. Ia terduduk lemas di lantai dapur.',
          'Kakaknya datang membawa tepung. Mereka membuat kue baru bersama-sama.',
          'Kini Dini tahu bahwa kegagalan bukan akhir dari segalanya.'],
          bahas: 'Cerita dibuka dengan tokoh dan keadaan awal. Kue yang gosong adalah masalah, bantuan kakak adalah penyelesaian, dan kalimat terakhir berisi pelajaran.', bantu: 'Mulailah dari keadaan awal. Lalu cari bagian yang memunculkan masalah.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Penanda waktu', d: 'Kata yang menunjukkan urutan peristiwa: *kemudian, setelah itu, keesokan harinya, tiba-tiba*.', c: '**Keesokan harinya**, sungai kembali tenang.' },
          { n: 'Kata kerja tindakan', d: 'Menunjukkan perbuatan tokoh: *berlari, menggenggam, melompat*.', c: 'Bima **melompat** ke atas batu.' },
          { n: 'Dialog', d: 'Percakapan tokoh yang ditulis dengan tanda petik. Dialog membantu pembaca mengenali watak tokoh.', c: '**"Tunggu aku!"** seru Bima.' },
          { n: 'Sudut pandang', d: 'Cara penulis bercerita. Orang pertama memakai *aku*. Orang ketiga memakai *ia* atau nama tokoh.', c: '**Ia** menahan napas dan menutup mata.' },
          { n: 'Bahasa kias', d: 'Kata yang tidak bermakna sebenarnya, dipakai untuk memperkuat suasana.', c: 'Angin **berbisik** di telinganya.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Langit cerah sejak pagi.', z: ', petir menyambar dengan keras.', o: ['Tiba-tiba', 'Misalnya', 'Yaitu'], k: 0, b: '"Tiba-tiba" menandai peristiwa yang tidak disangka.' },
          { a: 'Lampu jalan', z: 'melihat Bima pulang sendirian.', o: ['berwarna', 'berjumlah', 'mengantuk'], k: 2, b: 'Lampu tidak benar-benar mengantuk. Ini bahasa kias yang disebut personifikasi.' },
          { a: 'Bima membuka pintu,', z: 'ia menyalakan lampu.', o: ['tetapi', 'kemudian', 'karena'], k: 1, b: '"Kemudian" menunjukkan urutan dua peristiwa.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Perahu Kertas Bima', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Perahu Kertas Bima', sumber: 'Cerita disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Orientasi', b: 'Paragraf ini mengenalkan tokoh, tempat, waktu, dan benda yang penting bagi cerita.', t: '[[Sore itu|sore]], Bima duduk di tepi sungai belakang rumah. Di tangannya ada perahu kertas buatan Ayah. Ayah membuatnya sebelum berangkat bekerja ke luar kota.' },
          { p: 'puncak', n: 'Komplikasi', b: 'Masalah muncul ketika perahu hanyut dan Bima tidak dapat mengejarnya.', t: 'Bima meletakkan perahu itu di air yang tenang. [[Tiba-tiba|tiba]], hujan turun deras. Arus [[menyeret|seret]] perahunya menjauh. [[Ia|ia]] berlari, tetapi sungai [[lebih cepat daripada kakinya|cepat]].' },
          { p: 'bagian', n: 'Resolusi', b: 'Masalah selesai setelah Pak Darma membantu.', t: '[["Ini milikmu?"|dialog]] tanya Pak Darma dari bawah jembatan. Nelayan tua itu mengangkat perahu yang basah kuyup. Bima mengangguk dengan mata berkaca-kaca. Mereka lalu menjemur perahu itu di dekat tungku.' },
          { p: 'tutup', n: 'Koda', b: 'Paragraf ini menunjukkan pelajaran yang diperoleh Bima.', t: 'Malamnya, Bima menulis surat untuk Ayah. Ia tidak bercerita tentang perahu yang rusak. Ia bercerita tentang orang baik yang menolongnya.' }],
          catatan: { sore: ['Sore itu', 'Penanda waktu yang membuka cerita.'], tiba: ['Tiba-tiba', 'Penanda waktu untuk peristiwa yang tidak disangka. Sering muncul di awal komplikasi.'], seret: ['menyeret', 'Kata kerja tindakan. Membuat arus terasa kuat.'], ia: ['Ia', 'Penanda sudut pandang orang ketiga.'], cepat: ['lebih cepat daripada kakinya', 'Perbandingan yang menunjukkan bahwa Bima tidak mampu mengejar perahunya.'], dialog: ['"Ini milikmu?"', 'Dialog. Pertanyaan ini menunjukkan bahwa Pak Darma peduli.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Kunci Ruang Musik', sumber: 'Cerita disusun untuk CENDEKIA', isi: [
            'Nara adalah anggota baru kelompok musik sekolah. Ia memainkan biola peninggalan kakeknya. Pementasan pertama mereka tinggal dua hari lagi. Semua anggota berlatih dengan sungguh-sungguh. Pak Damar menitipkan kunci ruang musik kepada Nara. "Jaga baik-baik, ya," pesan Pak Damar.',
            'Keesokan harinya, Nara merogoh saku tasnya. Kunci itu tidak ada di sana. Jantungnya berdegup kencang seperti genderang. Ia mencari di kelas, kantin, dan lapangan. Namun, kunci itu tetap tidak ditemukan. Teman-temannya sudah menunggu di depan ruang musik.',
            '"Di mana kuncinya?" tanya Rio. Nara menunduk dan menggigit bibirnya. Ia ingin menyalahkan penjaga sekolah. Alasan itu pasti terdengar masuk akal. Akan tetapi, wajah kakeknya terlintas di benaknya. Kakek selalu memilih jujur dalam segala keadaan.',
            '"Aku menghilangkannya," kata Nara dengan suara lirih. Suasana di depan ruang itu mendadak hening. Rio menarik napas panjang dan menepuk bahu Nara. "Ayo, kita cari bersama," ajaknya. Mereka menyusuri jalan dari gerbang sampai perpustakaan. Tiba-tiba, Rio berseru dari bawah pohon ketapang. Kunci itu terselip di antara daun kering.',
            'Sore itu, latihan tetap berjalan sampai selesai. Nara mengikat kunci itu dengan pita merah. Ia lalu menceritakan semuanya kepada Pak Damar. Pak Damar tidak marah dan malah tersenyum. "Kunci bisa dibuat lagi," katanya. "Kepercayaan lebih sulit dibuat ulang." Nara mengangguk dan memeluk biolanya erat-erat.'] },
          b: { judul: 'Lentera di Hutan Arum', sumber: 'Cerita fantasi disusun untuk CENDEKIA', isi: [
            'Di kaki Gunung Sela terdapat Hutan Arum. Pohon-pohon di hutan itu dapat berbicara. Penduduk desa dilarang masuk setelah matahari terbenam. Suatu malam, adik Tira jatuh sakit. Obatnya adalah bunga biru dari dalam hutan. Tira mengambil lentera dan berangkat seorang diri.',
            'Angin malam berbisik di sela dedaunan. "Siapa yang berani datang?" tanya sebatang beringin. Suaranya berat seperti batu yang bergeser. Tira gemetar, tetapi kakinya tetap melangkah. "Namaku Tira dan adikku sedang sakit," jawabnya. Beringin itu terdiam cukup lama. "Bunga biru tumbuh di tepi Telaga Kaca," katanya.',
            'Tira berjalan mengikuti petunjuk beringin. Di tengah jalan, ia mendengar suara tangisan. Seekor anak rusa terperosok ke dalam lubang. Minyak di lentera Tira tinggal sedikit. Ia harus memilih dengan cepat. Tira meletakkan lentera dan menolong anak rusa itu. Tidak lama kemudian, lenteranya padam.',
            'Seluruh hutan menjadi gelap gulita. Tira tidak dapat melihat jalan pulang. Tiba-tiba, ratusan jamur di tanah menyala. Cahayanya membentuk jalan menuju Telaga Kaca. "Hutan ini mengingat setiap kebaikan," bisik beringin. Anak rusa berjalan di depan sebagai penunjuk arah.',
            'Tira memetik satu bunga biru dan segera pulang. Adiknya meminum ramuan bunga itu menjelang pagi. Perlahan, panas badannya mulai turun. Sejak malam itu, Tira tidak takut pada hutan. Ia sering membawa air untuk pohon beringin.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Di mana kunci ruang musik akhirnya ditemukan?', ['Di dalam saku tas', 'Di bawah pohon ketapang', 'Di depan ruang musik', 'Di dekat meja kantin'], [1], ['Nara sudah merogoh saku tasnya dan kunci tidak ada di sana.', 'Kunci terselip di antara daun kering di bawah pohon itu.', 'Tempat ini adalah tempat teman-teman Nara menunggu.', 'Nara mencari di kantin, tetapi kunci tidak ditemukan.'], 'Baca bagian akhir paragraf 4.', 'contoh'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Nara memainkan biola peninggalan kakeknya.', 'Rio memarahi Nara di depan teman-temannya.', 'Nara menceritakan kejadian itu kepada Pak Damar.'], [0, 1, 0], ['Sesuai. Pernyataan ini tertulis di paragraf 1.', 'Tidak sesuai. Rio menepuk bahu Nara dan mengajaknya mencari bersama.', 'Sesuai. Pernyataan ini tertulis di paragraf 5.'], 'Cocokkan setiap pernyataan dengan paragraf 1, 4, dan 5.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi kerangka cerita dengan menjodohkan setiap bagian dan peristiwanya!', ['Nara tidak menemukan kunci di tasnya', 'Pak Damar berpesan tentang kepercayaan', 'Nara menerima titipan kunci', 'Nara jujur dan kunci dicari bersama'], [2, 0, 3, 1], ['Orientasi mengenalkan Nara dan keadaan awal, yaitu saat ia dititipi kunci.', 'Komplikasi dimulai ketika kunci hilang.', 'Resolusi terjadi setelah Nara jujur dan teman-temannya membantu.', 'Koda berisi pelajaran bagi Nara.'], 'Urutkan peristiwa dari awal sampai akhir cerita.', 'struktur', { kiri: ['Orientasi', 'Komplikasi', 'Resolusi', 'Koda'] }),
          q('a', 'I4', 'pg', 'Kalimat "Jantungnya berdegup kencang seperti genderang" menggambarkan bahwa Nara merasa ....', ['bangga', 'gembira', 'bosan', 'cemas'], [3], ['Nara baru saja kehilangan kunci, jadi tidak ada alasan untuk bangga.', 'Kehilangan barang titipan bukan peristiwa yang menggembirakan.', 'Nara sibuk mencari kunci, jadi ia tidak sedang merasa bosan.', 'Nara sadar barang titipan itu hilang, sehingga ia cemas.'], 'Lihat peristiwa yang terjadi tepat sebelum kalimat itu.', 'bahasa'),
          q('a', 'T1', 'isian', 'Apa istilah untuk bagian narasi yang memunculkan masalah?', null, ['komplikasi', 'konflik'], ['Orientasi berisi pengenalan, sedangkan resolusi berisi penyelesaian masalah.'], 'Ingat empat bagian cerita pada langkah Struktur.', 'struktur'),
          q('a', 'I2', 'pg', 'Mengapa Nara akhirnya berkata jujur?', ['Ia takut dihukum oleh Pak Damar.', 'Ia dipaksa mengaku oleh Rio.', 'Ia teringat sikap jujur kakeknya.', 'Ia melihat kunci di tangan Rio.'], [2], ['Teks tidak menyebutkan ancaman hukuman.', 'Rio hanya bertanya dan tidak memaksa.', 'Wajah kakeknya terlintas tepat sebelum Nara mengaku.', 'Kunci baru ditemukan setelah Nara mengaku.'], 'Hubungkan akhir paragraf 3 dengan awal paragraf 4.', 'contoh'),
          q('a', 'I1', 'pgk', 'Nilai apa saja yang dapat dipetik dari cerita tersebut? Pilihlah semua jawaban yang benar!', ['Semangat memenangkan perlombaan', 'Kejujuran saat berbuat salah', 'Kecurigaan terhadap orang lain', 'Kerja sama mengatasi masalah'], [1, 3], ['Cerita ini tentang pementasan, dan tidak ada perlombaan.', 'Nara mengaku telah menghilangkan kunci.', 'Nara justru tidak jadi menyalahkan penjaga sekolah.', 'Teman-teman Nara membantu mencari kunci.'], 'Perhatikan tindakan tokoh yang membawa hasil baik.', 'contoh'),
          q('b', 'I3', 'pg', 'Apa yang paling mungkin dilakukan Tira jika bertemu hewan lain yang terluka?', ['Menolongnya dengan segera', 'Meninggalkannya di hutan', 'Menunggu perintah beringin', 'Memarahinya karena ceroboh'], [0], ['Tira pernah menolong anak rusa walaupun lenteranya hampir padam.', 'Tindakan ini berlawanan dengan watak Tira yang peduli.', 'Tira menolong anak rusa atas kemauannya sendiri.', 'Tira tidak pernah menunjukkan sikap pemarah.'], 'Gunakan tindakan Tira di paragraf 3 sebagai petunjuk.', 'contoh'),
          q('b', 'E3', 'pgk', 'Bagian cerita apa saja yang dapat menimbulkan rasa tegang? Pilihlah semua jawaban yang benar!', ['Lentera Tira padam di tengah hutan.', 'Tira membawa air untuk beringin.', 'Beringin bertanya dengan suara berat.', 'Panas badan adik Tira mulai turun.'], [0, 2], ['Tira sendirian dalam gelap, sehingga pembaca mengkhawatirkannya.', 'Bagian ini menunjukkan persahabatan dan terasa tenang.', 'Suara berat itu muncul tiba-tiba, dan Tira sampai gemetar.', 'Bagian ini menimbulkan rasa lega.'], 'Bayangkan perasaanmu jika berada di posisi Tira.', 'pengertian'),
          q('b', 'E1', 'kategori', 'Tentukan apakah setiap peristiwa berikut relevan dengan kepedulian Tira!', ['Seorang siswa menolong temannya yang jatuh di jalan.', 'Seorang siswa menyalin tugas agar cepat selesai.', 'Seorang siswa menunda bermain demi merawat adiknya.'], [0, 1, 0], ['Relevan. Tira juga berhenti untuk menolong walaupun sedang terburu-buru.', 'Tidak relevan. Menyalin tugas tidak menunjukkan kepedulian kepada orang lain.', 'Relevan. Tira juga mengutamakan adiknya yang sakit.'], 'Tentukan dulu bentuk kepedulian Tira, lalu bandingkan dengan setiap peristiwa.', 'contoh', { kat: ['Relevan', 'Tidak relevan'] })] }]
  });
}

/* CENDEKIA: isi materi Teks Prosedur. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'pro', judul: 'Teks Prosedur',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Prosedur', blok: [
        { jenis: 'teks', isi: 'Pernahkah kamu merakit mainan tanpa membaca petunjuknya, lalu ada bagian yang tersisa? Urutan langkah ternyata penting. Teks yang memandu kita melakukan sesuatu dengan benar disebut **teks prosedur**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['membedakan langkah dari informasi biasa,', 'mengenali tujuan, bahan, dan langkah dalam teks prosedur,', 'mengurutkan langkah secara logis,', 'menilai apakah sebuah petunjuk sudah jelas dan lengkap.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks prosedur?', blok: [
        { jenis: 'teks', isi: 'Teks prosedur adalah teks yang berisi **langkah-langkah berurutan** untuk mencapai suatu tujuan. Contohnya resep masakan, petunjuk memakai alat, dan cara mendaftar kegiatan.\n\nLangkahnya harus **jelas, lengkap, dan urut** supaya pembaca memperoleh hasil yang sama.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Langkah atau bukan?', petunjuk: 'Pilih "Langkah" jika kalimat menyuruh pembaca melakukan sesuatu.', pilihan: ['Langkah', 'Bukan'], isi: [
          { t: 'Rendam biji cabai dalam air hangat.', k: 0, b: 'Kata "rendam" menyuruh pembaca melakukan tindakan.' },
          { t: 'Cabai mengandung banyak vitamin C.', k: 1, b: 'Kalimat ini memberi informasi tentang cabai.' },
          { t: 'Jangan menyiram bibit pada siang hari.', k: 0, b: 'Larangan juga termasuk petunjuk yang harus diikuti pembaca.' },
          { t: 'Harga cabai naik menjelang hari raya.', k: 1, b: 'Kalimat ini lebih cocok untuk teks berita.' }] },
        { jenis: 'banding', judul: 'Petunjuk yang jelas dan yang kurang jelas', isi: [
          { n: 'Jelas', d: 'Menyebut ukuran, waktu, atau cara dengan **pasti**.', c: 'Siram bibit dengan setengah gelas air setiap pagi.' },
          { n: 'Kurang jelas', d: 'Pembaca harus **menebak** sendiri maksudnya.', c: 'Siram bibit dengan air sampai kira-kira cukup.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Bagian yang menyusun teks', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Tujuan', a: 'Pembuka', d: 'Menjelaskan hasil yang akan dicapai atau manfaat kegiatan.', c: 'Menanam cabai sendiri dapat menghemat belanja dapur.' },
          { p: 'puncak', n: 'Alat dan bahan', a: 'Persiapan', d: 'Menyebut benda yang diperlukan. Petunjuk yang tidak memerlukan benda boleh tidak memiliki bagian ini.', c: 'Siapkan biji cabai, pot, dan tanah gembur.' },
          { p: 'bagian', n: 'Langkah-langkah', a: 'Isi', d: 'Berisi urutan tindakan. Urutannya tidak boleh ditukar jika memengaruhi hasil.', c: 'Pertama, rendam biji selama satu malam.' },
          { p: 'tutup', n: 'Penutup', a: 'Akhir', d: 'Berisi hasil akhir, saran, atau peringatan. Bagian ini boleh tidak ada.', c: 'Cabai siap dipetik setelah sekitar tiga bulan.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun langkahnya', petunjuk: 'Ketuk langkah membuat teh sesuai urutan. Ketuk lagi untuk membatalkan.', acak: [2, 3, 1, 0], isi: [
          'Didihkan air sebanyak dua gelas.',
          'Masukkan kantong teh ke dalam cangkir, lalu tuang air mendidih itu.',
          'Diamkan tiga menit, kemudian angkat kantong tehnya.',
          'Terakhir, tambahkan gula dan aduk sampai larut.'],
          bahas: 'Air harus mendidih sebelum dituang. Kantong teh baru dapat diangkat setelah diseduh. Kata "terakhir" menandai langkah penutup.', bantu: 'Frasa "air mendidih itu" menunjukkan bahwa air sudah dipanaskan pada langkah sebelumnya.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kalimat perintah', d: 'Kalimat yang meminta pembaca bertindak. Biasanya dimulai dengan kata kerja: *potong, campurkan, tekan*.', c: '**Potong** daun bawang tipis-tipis.' },
          { n: 'Kalimat larangan', d: 'Mencegah pembaca melakukan kesalahan. Penandanya *jangan* dan *hindari*.', c: '**Jangan** membuka tutup panci.' },
          { n: 'Kata urutan', d: 'Menunjukkan urutan langkah: *pertama, kedua, selanjutnya, terakhir*.', c: '**Selanjutnya**, tutup lubang dengan tanah.' },
          { n: 'Keterangan ukuran dan waktu', d: 'Menjelaskan jumlah atau lamanya tindakan agar hasilnya tepat.', c: 'Rebus **selama sepuluh menit**.' },
          { n: 'Keterangan cara', d: 'Menjelaskan bagaimana tindakan dilakukan: *perlahan, dengan hati-hati, sampai rata*.', c: 'Aduk **perlahan sampai rata**.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: '', z: 'tanah ke dalam pot sampai hampir penuh.', o: ['Dimasukkan', 'Masukkan', 'Memasukkan'], k: 1, b: 'Kalimat perintah memakai kata kerja dasar atau berakhiran -kan, tanpa awalan me-.' },
          { a: 'Panggang kue', z: 'pada suhu 180 °C.', o: ['selama 30 menit', 'dengan sebentar', 'kapan saja'], k: 0, b: 'Waktu yang pasti membuat petunjuk mudah diikuti.' },
          { a: '', z: 'menyentuh panci yang masih panas.', o: ['Silakan', 'Mari', 'Hindari'], k: 2, b: '"Hindari" menandai larangan untuk menjaga keselamatan.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Menanam Cabai dari Biji', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Menanam Cabai dari Biji', sumber: 'Teks disusun untuk CENDEKIA. Lama tumbuh bisa berbeda sesuai jenis cabai dan cuaca.', isi: [
          { p: 'umum', n: 'Tujuan', b: 'Paragraf ini menjelaskan manfaat menanam cabai sendiri.', t: 'Cabai hampir selalu ada di dapur kita. Dengan menanamnya sendiri, kita dapat menghemat belanja. Tanaman ini dapat tumbuh di pot kecil.' },
          { p: 'puncak', n: 'Alat dan bahan', b: 'Paragraf ini menyebut semua benda yang harus disiapkan sebelum mulai.', t: '[[Siapkan|siapkan]] biji cabai, pot berlubang, tanah gembur, dan air. Pilih biji dari cabai yang tua dan segar.' },
          { p: 'bagian', n: 'Langkah-langkah', b: 'Paragraf ini memuat urutan tindakan. Perhatikan kata urutannya.', t: '[[Pertama|pertama]], rendam biji [[selama satu malam|malam]]. Kedua, isi pot dengan tanah gembur. Ketiga, tanam biji sedalam [[satu sentimeter|senti]]. [[Selanjutnya|lanjut]], siram tanah [[secara perlahan|pelan]]. [[Jangan|jangan]] menyiram terlalu banyak agar biji tidak busuk.' },
          { p: 'tutup', n: 'Penutup', b: 'Paragraf ini memberi saran perawatan dan perkiraan hasil.', t: 'Letakkan pot di tempat yang terkena sinar matahari. Tunas biasanya muncul setelah satu sampai dua minggu. Cabai dapat dipetik setelah sekitar tiga bulan.' }],
          catatan: { siapkan: ['Siapkan', 'Kata kerja perintah. Meminta pembaca menyediakan alat dan bahan.'], pertama: ['Pertama', 'Kata urutan. Menandai langkah awal.'], malam: ['selama satu malam', 'Keterangan waktu. Menjelaskan lamanya tindakan.'], senti: ['satu sentimeter', 'Keterangan ukuran. Membuat petunjuk lebih pasti.'], lanjut: ['Selanjutnya', 'Kata urutan. Menghubungkan langkah ini dengan langkah sebelumnya.'], pelan: ['secara perlahan', 'Keterangan cara.'], jangan: ['Jangan', 'Penanda larangan. Alasannya disebut sesudah kata "agar".'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Membuat Kompos di Rumah', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Sisa dapur sering berakhir di tempat sampah. Padahal, sisa dapur dapat diolah menjadi kompos. Kompos menyuburkan tanah dan mengurangi sampah rumah. Cara membuatnya mudah dan biayanya murah. Ikuti petunjuk berikut dengan teliti.',
            'Siapkan bahan dan alat terlebih dahulu. Bahan basahnya adalah sisa sayur dan kulit buah. Bahan keringnya adalah daun kering dan potongan kardus. Siapkan pula tanah, air, dan ember bertutup. Ember itu harus memiliki lubang kecil di dasarnya. Hindari daging, minyak, dan makanan bersantan. Bahan tersebut menimbulkan bau dan mengundang lalat.',
            'Pertama, potong semua bahan menjadi ukuran kecil. Potongan kecil lebih cepat membusuk. Kedua, masukkan tanah ke dasar ember. Tebal lapisan tanah kira-kira lima sentimeter. Ketiga, masukkan bahan kering di atas tanah. Keempat, tambahkan bahan basah secukupnya. Perbandingannya adalah dua bagian kering dan satu bagian basah. Kelima, percikkan air sampai campuran terasa lembap. Terakhir, tutup ember dan simpan di tempat teduh.',
            'Aduk campuran itu satu kali setiap minggu. Pengadukan memberi udara bagi makhluk pengurai. Periksa juga kelembapannya dengan cara meremas campuran. Tambahkan daun kering apabila campuran terlalu basah. Sebaliknya, percikkan air apabila campuran terlalu kering.',
            'Kompos biasanya matang setelah dua sampai tiga bulan. Warnanya cokelat kehitaman dan baunya seperti tanah. Ayak kompos sebelum digunakan untuk tanaman. Simpan sisanya dalam karung yang kering.'] },
          b: { judul: 'Merawat Sepeda di Rumah', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Sepeda memerlukan perawatan secara teratur. Sepeda terawat lebih aman dan lebih awet. Perawatan ringan dapat dilakukan sendiri di rumah. Waktunya cukup tiga puluh menit setiap dua minggu.',
            'Siapkan ember, sabun lembut, dan dua kain lap. Siapkan juga sikat kecil dan pompa ban. Sediakan pula pelumas khusus untuk rantai sepeda. Letakkan sepeda di tempat datar dan teduh.',
            'Pertama, bersihkan debu dengan kain basah. Kedua, gosok bagian kotor dengan air sabun. Jangan menyemprot rantai dengan air bertekanan tinggi. Air dapat masuk dan membuat komponen berkarat. Ketiga, bilas sepeda dan keringkan dengan kain bersih. Sepeda bersih juga lebih enak dipandang.',
            'Keempat, bersihkan rantai dengan sikat kecil. Putar pedal perlahan dan sikat setiap mata rantai. Kelima, teteskan pelumas pada rantai yang sudah kering. Gunakan pelumas secukupnya dan lap sisanya. Pelumas berlebihan justru membuat debu mudah menempel.',
            'Setelah itu, periksa kedua ban sepeda. Tekan ban dengan ibu jari. Pompa ban apabila terasa lembek. Kemudian, periksa rem depan dan rem belakang. Tarik tuas rem sambil mendorong sepeda. Roda harus berhenti dan tidak bergeser. Bawalah sepeda ke bengkel apabila rem tidak pakem.',
            'Terakhir, simpan sepeda di tempat kering. Hindari hujan dan panas matahari langsung. Catat tanggal perawatan pada kalender. Catatan itu membantu jadwal perawatan berikutnya. Dengan demikian, sepeda selalu siap dan nyaman digunakan.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Berapa perbandingan bahan kering dan bahan basah dalam pembuatan kompos?', ['1 : 1', '1 : 2', '2 : 1', '3 : 1'], [2], ['Jumlah kedua bahan tidak sama banyak.', 'Perbandingan ini terbalik. Bahan kering harus lebih banyak.', 'Teks menyebut dua bagian kering dan satu bagian basah.', 'Bahan kering hanya dua kali bahan basah, bukan tiga kali.'], 'Cari kata "perbandingannya" di paragraf 3.', 'contoh'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Ember kompos harus memiliki lubang kecil di dasarnya.', 'Campuran kompos diaduk satu kali setiap hari.', 'Daging sebaiknya tidak dimasukkan ke dalam ember.'], [0, 1, 0], ['Sesuai. Pernyataan ini tertulis di paragraf 2.', 'Tidak sesuai. Campuran diaduk satu kali setiap minggu.', 'Sesuai. Daging menimbulkan bau dan mengundang lalat.'], 'Cocokkan setiap pernyataan dengan paragraf 2 dan 4.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi bagan langkah dengan menjodohkan urutan dan tindakannya!', ['Memasukkan bahan kering', 'Memercikkan air', 'Memasukkan tanah', 'Menambahkan bahan basah'], [2, 0, 3, 1], ['Tanah menjadi lapisan paling bawah.', 'Bahan kering diletakkan di atas tanah.', 'Bahan basah ditambahkan setelah bahan kering.', 'Air dipercikkan setelah semua bahan masuk.'], 'Ikuti kata urutan di paragraf 3.', 'struktur', { kiri: ['Langkah kedua', 'Langkah ketiga', 'Langkah keempat', 'Langkah kelima'] }),
          q('a', 'I2', 'pg', 'Campuran kompos Dika meneteskan air ketika diremas. Apa yang sebaiknya Dika lakukan?', ['Menambahkan daun kering', 'Menambahkan sisa sayur', 'Memercikkan air bersih', 'Memasukkan kuah santan'], [0], ['Air yang menetes menandakan campuran terlalu basah, dan daun kering menyerap air.', 'Sisa sayur termasuk bahan basah, sehingga campuran makin basah.', 'Air hanya ditambahkan jika campuran terlalu kering.', 'Makanan bersantan harus dihindari karena menimbulkan bau.'], 'Tentukan keadaan campuran Dika, lalu cari sarannya di paragraf 4.', 'contoh'),
          q('a', 'T1', 'isian', 'Apa istilah untuk makhluk yang membusukkan bahan kompos?', null, ['pengurai', 'makhluk pengurai'], ['Makhluk ini memerlukan udara, sehingga campuran perlu diaduk.'], 'Cari alasan pengadukan di paragraf 4.', 'bahasa'),
          q('a', 'I2', 'pg', 'Apa akibat yang paling mungkin jika campuran kompos tidak pernah diaduk?', ['Tanah mengeras dan ember menjadi bocor.', 'Udara berkurang dan pembusukan melambat.', 'Daun kering tumbuh menjadi tanaman baru.', 'Air bertambah dan warnanya menjadi putih.'], [1], ['Teks tidak menghubungkan pengadukan dengan kerusakan ember.', 'Pengadukan memberi udara bagi pengurai. Tanpa udara, kerja pengurai terganggu.', 'Daun kering adalah bahan mati dan akan membusuk.', 'Mengaduk tidak menambah atau mengurangi air.'], 'Cari fungsi pengadukan, lalu bayangkan jika fungsi itu hilang.', 'contoh'),
          q('a', 'I2', 'pgk', 'Sari memeriksa kompos berumur tiga minggu. Keadaan apa saja yang menunjukkan bahwa kompos itu belum matang? Pilihlah semua jawaban yang benar!', ['Kulit buah masih terlihat utuh.', 'Warnanya cokelat kehitaman.', 'Baunya seperti sayur busuk.', 'Aromanya menyerupai tanah.'], [0, 2], ['Bahan yang masih utuh berarti belum terurai.', 'Warna ini justru ciri kompos matang.', 'Kompos matang berbau seperti tanah, bukan seperti sayur busuk.', 'Aroma ini justru ciri kompos matang.'], 'Bandingkan setiap keadaan dengan ciri kompos matang di paragraf 5.', 'contoh'),
          q('b', 'I1', 'pg', 'Apa ide pokok paragraf kelima?', ['Pembelian ban dan rem baru', 'Kegiatan bengkel pada hari kerja', 'Cara mendorong sepeda dengan aman', 'Pemeriksaan ban dan rem sepeda'], [3], ['Teks membahas pemeriksaan, bukan pembelian.', 'Bengkel hanya disebut jika rem tidak pakem.', 'Mendorong sepeda hanya bagian dari cara memeriksa rem.', 'Semua kalimat menjelaskan cara memeriksa ban dan rem.'], 'Cari kata yang berulang dalam paragraf 5.', 'struktur'),
          q('b', 'E2', 'pgk', 'Beni meneteskan banyak pelumas pada rantai yang masih basah. Penilaian apa saja yang tepat terhadap tindakan Beni? Pilihlah semua jawaban yang benar!', ['Rantai perlu disemprot air lagi.', 'Rantai perlu dikeringkan dahulu.', 'Pelumas perlu diganti dengan sabun.', 'Pelumas perlu dipakai secukupnya.'], [1, 3], ['Air bertekanan dapat membuat komponen berkarat.', 'Langkah kelima menyebut rantai yang sudah kering.', 'Sabun dipakai untuk membersihkan, bukan melumasi.', 'Pelumas berlebihan membuat debu mudah menempel.'], 'Bandingkan tindakan Beni dengan langkah kelima di paragraf 4.', 'pengertian'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Kata urutan membuat langkahnya mudah diikuti.', 'Teks menyebutkan alat sebelum langkah pertama.', 'Teks menjelaskan cara mengganti rem yang rusak.'], [0, 0, 1], ['Tepat. Teks memakai kata pertama, kedua, sampai terakhir.', 'Tepat. Alat disebutkan di paragraf 2, sedangkan langkah dimulai di paragraf 3.', 'Tidak tepat. Teks hanya menyarankan membawa sepeda ke bengkel.'], 'Cari bukti di dalam teks untuk setiap penilaian.', 'struktur', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Berita. Semua nama dan peristiwa dalam teksnya rekaan. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'ber', judul: 'Teks Berita',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Berita', blok: [
        { jenis: 'teks', isi: 'Seorang teman berkata, "Besok sekolah libur!" Kamu tentu ingin tahu siapa yang mengumumkan, kapan, dan mengapa. Pertanyaan seperti itulah yang harus dijawab oleh **teks berita**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menemukan unsur apa, siapa, kapan, di mana, mengapa, dan bagaimana,', 'mengenali bagian-bagian teks berita,', 'membedakan fakta, pendapat, dan harapan dalam berita,', 'menilai apakah sebuah berita layak dipercaya.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks berita?', blok: [
        { jenis: 'teks', isi: 'Teks berita adalah teks yang melaporkan **peristiwa nyata**, terutama yang baru terjadi dan penting bagi banyak orang.\n\nBerita yang lengkap menjawab enam pertanyaan, yaitu **apa, di mana, kapan, siapa, mengapa,** dan **bagaimana**. Enam unsur ini sering disingkat **ADIKSIMBA**.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Fakta atau pendapat?', petunjuk: 'Wartawan harus bisa membedakan keduanya. Bagaimana denganmu?', pilihan: ['Fakta', 'Pendapat'], isi: [
          { t: 'Lomba diikuti oleh 120 peserta dari delapan sekolah.', k: 0, b: 'Jumlah peserta dapat diperiksa pada daftar hadir.' },
          { t: 'Lomba tahun ini jauh lebih seru daripada tahun lalu.', k: 1, b: 'Kata "lebih seru" bergantung pada perasaan tiap orang.' },
          { t: 'Pemenang diumumkan pada Sabtu pukul 15.00.', k: 0, b: 'Waktu pengumuman dapat diperiksa kebenarannya.' },
          { t: 'Panitia seharusnya menyediakan hadiah yang lebih besar.', k: 1, b: 'Kata "seharusnya" menandai saran atau pendapat.' }] },
        { jenis: 'banding', judul: 'Berita dan kabar bohong', isi: [
          { n: 'Berita', d: 'Menyebut **sumber yang jelas** dan dapat diperiksa.', c: 'Kepala sekolah, Hendra Wijaya, mengumumkan jadwal ujian pada Senin (2/3).' },
          { n: 'Kabar bohong', d: 'Sumbernya **tidak jelas** dan sering mendesak pembaca untuk menyebarkannya.', c: 'Kata orang, ujian dibatalkan! Sebarkan pesan ini sekarang juga!' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Bagian yang menyusun berita', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian. Informasi terpenting diletakkan di atas.', isi: [
          { p: 'puncak', n: 'Judul', a: 'Teratas', d: 'Menyampaikan inti berita secara singkat dan menarik.', c: 'Siswa Bersihkan Sungai Wangi' },
          { p: 'umum', n: 'Kepala berita', a: 'Pembuka', d: 'Memuat inti peristiwa. Biasanya menjawab apa, siapa, kapan, dan di mana. Bagian ini juga disebut teras berita.', c: 'Sebanyak 80 siswa membersihkan Sungai Wangi pada Minggu pagi.' },
          { p: 'bagian', n: 'Tubuh berita', a: 'Isi', d: 'Menjelaskan mengapa dan bagaimana peristiwa terjadi, lengkap dengan kutipan narasumber.', c: 'Kegiatan itu diadakan karena sungai sering meluap.' },
          { p: 'tutup', n: 'Ekor berita', a: 'Penutup', d: 'Berisi informasi tambahan. Jika dihilangkan, inti berita tetap dapat dipahami.', c: 'Kegiatan serupa akan diadakan bulan depan.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun beritanya', petunjuk: 'Ketuk paragraf dari yang terpenting. Ketuk lagi untuk membatalkan.', acak: [1, 2, 3, 0], isi: [
          'Kelas VIII B memenangi lomba kebersihan SMP Cakrawala pada Jumat pagi.',
          'Kemenangan itu diraih karena kelas tersebut memilah sampah setiap hari.',
          '"Kami membagi tugas piket secara adil," kata ketua kelas, Maya, tentang cara mereka memilah sampah.',
          'Lomba serupa akan diadakan kembali pada semester depan.'],
          bahas: 'Berita dibuka dengan inti peristiwa. Setelah itu muncul alasan dan kutipan yang menjelaskannya. Rencana lomba berikutnya hanya informasi tambahan.', bantu: 'Cari kalimat yang menjawab siapa, apa, dan kapan sekaligus. Informasi tambahan diletakkan paling akhir.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Bahasa baku', d: 'Berita memakai kata baku dan kalimat yang singkat agar dipahami semua orang.', c: 'Warga **tidak** boleh masuk, bukan *nggak* boleh masuk.' },
          { n: 'Kalimat langsung', d: 'Mengutip ucapan narasumber apa adanya dan memakai tanda petik.', c: '**"Air mulai surut,"** kata Bu Lurah.' },
          { n: 'Kalimat tidak langsung', d: 'Menyampaikan isi ucapan narasumber dengan kalimat penulis, tanpa tanda petik.', c: 'Bu Lurah mengatakan **bahwa air mulai surut**.' },
          { n: 'Keterangan waktu dan tempat', d: 'Menunjukkan kapan dan di mana peristiwa terjadi.', c: 'Acara berlangsung **di aula pada Senin (2/3)**.' },
          { n: 'Narasumber', d: 'Orang yang memberi keterangan dalam berita. Nama dan jabatannya perlu disebutkan.', c: '**Ketua panitia, Lestari,** menjelaskan jadwal acara.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Wali kota', z: 'jembatan itu selesai bulan depan.', o: ['mengatakan bahwa', 'bilang kalau', 'ngomong'], k: 0, b: '"Mengatakan bahwa" adalah bentuk baku untuk kalimat tidak langsung.' },
          { a: '"Kami siap membantu,"', z: 'ketua regu penolong.', o: ['karena', 'adalah', 'ujar'], k: 2, b: '"Ujar" menghubungkan kutipan langsung dengan narasumbernya.' },
          { a: 'Banjir terjadi', z: 'saluran air tersumbat sampah.', o: ['sedangkan', 'karena', 'supaya'], k: 1, b: '"Karena" menjawab unsur mengapa.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Siswa Bersihkan Sungai Wangi', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Siswa Bersihkan Sungai Wangi', sumber: 'Berita rekaan, disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Kepala berita', b: 'Paragraf ini langsung menjawab siapa, apa, di mana, dan kapan.', t: '[[Sebanyak 80 siswa|siapa]] SMP Cakrawala [[membersihkan Sungai Wangi|apa]] [[pada Minggu (12/4) pagi|kapan]]. Mereka mengumpulkan 35 karung sampah dalam tiga jam.' },
          { p: 'bagian', n: 'Tubuh berita: alasan', b: 'Paragraf ini menjawab unsur mengapa.', t: 'Kegiatan itu diadakan [[karena|karena]] sungai tersebut sering meluap. Sampah plastik menyumbat alirannya setiap musim hujan. [[Ketua RW setempat, Bahar,|narasumber]] mengatakan [[bahwa|bahwa]] air pernah masuk ke rumah warga.' },
          { p: 'bagian', n: 'Tubuh berita: cara', b: 'Paragraf ini menjawab unsur bagaimana.', t: 'Siswa dibagi menjadi delapan kelompok. Setiap kelompok membersihkan satu bagian sungai dengan jaring dan sarung tangan. [["Kami juga memilah plastik untuk didaur ulang,"|langsung]] kata ketua OSIS, Anisa.' },
          { p: 'tutup', n: 'Ekor berita', b: 'Paragraf ini hanya berisi informasi tambahan tentang rencana berikutnya.', t: 'Kegiatan serupa akan diadakan bulan depan. Warga sekitar diundang untuk ikut serta.' }],
          catatan: { siapa: ['Sebanyak 80 siswa', 'Menjawab unsur siapa.'], apa: ['membersihkan Sungai Wangi', 'Menjawab unsur apa, sekaligus menunjukkan tempatnya.'], kapan: ['pada Minggu (12/4) pagi', 'Keterangan waktu. Menjawab unsur kapan.'], karena: ['karena', 'Konjungsi sebab. Menandai jawaban unsur mengapa.'], narasumber: ['Ketua RW setempat, Bahar,', 'Narasumber. Nama dan jabatannya disebutkan dengan jelas.'], bahwa: ['bahwa', 'Penanda kalimat tidak langsung.'], langsung: ['"Kami juga memilah plastik untuk didaur ulang,"', 'Kalimat langsung. Ucapan narasumber dikutip dengan tanda petik.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Pekan Literasi Dorong Minat Baca Siswa', sumber: 'Berita rekaan, disusun untuk CENDEKIA', isi: [
            'SMP Cakrawala menggelar Pekan Literasi pada Senin (2/3). Kegiatan itu berlangsung di aula sekolah. Sebanyak 480 siswa mengikuti acara pembukaan. Acara ini bertujuan menumbuhkan kebiasaan membaca.',
            'Ketua panitia, Lestari, menjelaskan rangkaian kegiatan. Kegiatan berlangsung selama lima hari, sampai Jumat (6/3). Hari pertama diisi bedah buku dan pameran. Hari kedua dan ketiga diisi lomba mendongeng. Dua hari terakhir diisi pertukaran buku.',
            '"Setiap siswa membawa satu buku dari rumah," kata Lestari. Buku itu dapat ditukar dengan buku lain. Panitia menyiapkan sepuluh meja untuk pertukaran tersebut. Petugas mencatat judul buku sebelum ditukarkan. Buku rusak tidak diterima oleh panitia.',
            'Kepala sekolah, Hendra Wijaya, mendukung kegiatan itu. Menurutnya, peminjaman buku sempat menurun tahun lalu. Rata-rata hanya 60 buku dipinjam setiap pekan. Sekolah lalu menambah jam buka perpustakaan. Jumlah peminjaman kini naik menjadi 150 buku. "Kami ingin angka itu terus bertambah," ujarnya.',
            'Kegiatan ini juga mendapat sambutan baik dari siswa. Raka, siswa kelas VIII, menukarkan sebuah novel. Ia mendapat buku tentang hewan laut. "Saya jadi mengenal bacaan baru," katanya. Temannya, Sinta, mengikuti lomba mendongeng. Ia membawakan cerita rakyat dari Sumatra.',
            'Panitia juga menerima sumbangan buku dari orang tua. Semua sumbangan akan disimpan di pojok baca kelas. Pekan Literasi akan ditutup dengan pengumuman pemenang. Sekolah berencana mengadakan kegiatan serupa tahun depan.'] },
          b: { judul: 'Warga Pesisir Tanam Seribu Bibit Bakau', sumber: 'Berita rekaan, disusun untuk CENDEKIA', isi: [
            'Ratusan warga Desa Pesisir Indah menanam bibit bakau. Kegiatan itu berlangsung pada Sabtu (18/4) pagi. Mereka menanam seribu bibit di tepi pantai. Penanaman dilakukan untuk mencegah pengikisan pantai.',
            'Kepala desa, Suryadi, menyebut kondisi pantai mengkhawatirkan. "Garis pantai mundur lima meter dalam tiga tahun," katanya. Air laut pernah masuk ke halaman rumah warga. Tiga rumah bahkan harus dipindahkan ke tempat lain.',
            'Pegiat lingkungan, Wulan, memandu penanaman tersebut. Ia menjelaskan manfaat akar bakau. Akar itu menahan lumpur dan meredam ombak. Akar bakau juga menjadi tempat hidup ikan kecil. Bibit ditanam dengan jarak satu meter. Setiap bibit diikat pada sebatang bambu. Bambu itu menjaga bibit dari hempasan ombak.',
            'Kegiatan serupa pernah dilakukan dua tahun lalu. Saat itu, warga menanam lima ratus bibit. Namun, hanya dua ratus bibit berhasil tumbuh. Sebagian besar bibit hanyut terbawa ombak. Warga belum memakai bambu sebagai penahan. Perawatan juga tidak dilakukan secara teratur.',
            'Kali ini, warga membentuk kelompok perawat bakau. Kelompok itu beranggotakan dua puluh orang. Mereka akan memeriksa bibit setiap akhir pekan. Bibit mati akan segera diganti. Siswa sekolah setempat juga ikut membantu. Mereka mencatat pertumbuhan bibit setiap bulan.',
            'Warga berharap penanaman kali ini lebih berhasil. "Kami ingin anak cucu tetap memiliki pantai," ujar Suryadi. Penanaman berikutnya dijadwalkan pada bulan Oktober.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Di mana acara pembukaan Pekan Literasi berlangsung?', ['Di ruang perpustakaan', 'Di pojok baca kelas', 'Di aula sekolah', 'Di halaman sekolah'], [2], ['Perpustakaan disebut karena jam bukanya ditambah.', 'Pojok baca menjadi tempat menyimpan buku sumbangan.', 'Tempat ini tertulis di paragraf 1.', 'Halaman sekolah tidak disebutkan dalam berita.'], 'Unsur tempat biasanya ada di kepala berita.', 'struktur'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Acara pembukaan diikuti oleh 480 siswa.', 'Panitia menerima buku yang sudah rusak.', 'Sinta membawakan cerita rakyat dari Sumatra.'], [0, 1, 0], ['Sesuai. Jumlah ini tertulis di paragraf 1.', 'Tidak sesuai. Paragraf 3 menyebutkan bahwa buku rusak tidak diterima.', 'Sesuai. Pernyataan ini tertulis di paragraf 5.'], 'Cocokkan setiap pernyataan dengan paragraf 1, 3, dan 5.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi bagan unsur berita dengan menjodohkan pertanyaan dan jawabannya!', ['2 sampai 6 Maret', 'Pekan Literasi', 'Agar siswa terbiasa membaca', 'Siswa SMP Cakrawala'], [1, 3, 0, 2], ['Unsur apa menjelaskan peristiwa atau kegiatannya.', 'Unsur siapa menjelaskan orang yang terlibat.', 'Unsur kapan menjelaskan waktu kegiatan.', 'Unsur mengapa menjelaskan alasan atau tujuan kegiatan.'], 'Semua jawabannya ada di paragraf 1 dan 2.', 'pengertian', { kiri: ['Apa?', 'Siapa?', 'Kapan?', 'Mengapa?'] }),
          q('a', 'I2', 'pg', 'Pada hari apa saja pertukaran buku berlangsung?', ['Senin dan Selasa', 'Selasa dan Rabu', 'Rabu dan Kamis', 'Kamis dan Jumat'], [3], ['Senin adalah hari pertama, yaitu bedah buku dan pameran.', 'Dua hari ini adalah hari kedua dan ketiga, yaitu lomba mendongeng.', 'Rabu masih diisi lomba mendongeng.', 'Kegiatan berlangsung Senin sampai Jumat, jadi dua hari terakhirnya adalah Kamis dan Jumat.'], 'Buat urutan hari dari Senin sampai Jumat, lalu isi kegiatannya.', 'contoh'),
          q('a', 'T1', 'isian', 'Apa istilah untuk orang yang memberi keterangan dalam berita, seperti Lestari dan Hendra Wijaya?', null, ['narasumber', 'nara sumber'], ['Wartawan adalah orang yang menulis berita, sedangkan orang yang memberi keterangan disebut narasumber.'], 'Ingat kartu istilah pada langkah Bahasa.', 'bahasa'),
          q('a', 'I2', 'pg', 'Apa penyebab yang paling mungkin dari naiknya peminjaman buku?', ['Jumlah meja pertukaran buku ditambah.', 'Jam buka perpustakaan diperpanjang.', 'Buku rusak ditolak oleh panitia.', 'Lomba mendongeng diadakan setiap pekan.'], [1], ['Meja itu untuk pertukaran buku, bukan peminjaman.', 'Kenaikan disebutkan tepat setelah jam buka ditambah.', 'Penolakan buku rusak berlaku pada kegiatan pertukaran.', 'Lomba hanya berlangsung dua hari dalam Pekan Literasi.'], 'Perhatikan urutan peristiwa di paragraf 4.', 'contoh'),
          q('a', 'I1', 'pgk', 'Informasi apa saja yang mendukung gagasan bahwa kegiatan ini disambut baik? Pilihlah semua jawaban yang benar!', ['Orang tua siswa menyumbangkan buku.', 'Petugas mencatat judul setiap buku.', 'Raka senang mengenal bacaan baru.', 'Peminjaman buku menurun tahun lalu.'], [0, 2], ['Sumbangan menunjukkan dukungan dari orang tua.', 'Pencatatan adalah tugas panitia, bukan bentuk sambutan.', 'Ucapan Raka menunjukkan tanggapan yang baik.', 'Informasi ini terjadi sebelum kegiatan dan bukan bentuk sambutan.'], 'Cari tanggapan dari peserta dan pihak lain.', 'contoh'),
          q('b', 'I3', 'pg', 'Apa yang paling mungkin terjadi pada bibit bakau yang ditanam kali ini?', ['Lebih banyak bibit bertahan hidup.', 'Semua bibit hanyut dalam sehari.', 'Bibit tumbuh tanpa perlu perawatan.', 'Bibit dipindahkan ke halaman rumah.'], [0], ['Bibit kini diikat pada bambu dan diperiksa setiap pekan.', 'Bambu justru menjaga bibit dari hempasan ombak.', 'Warga membentuk kelompok khusus untuk merawat bibit.', 'Bakau ditanam di tepi pantai untuk mencegah pengikisan.'], 'Bandingkan cara penanaman dua tahun lalu dengan kali ini.', 'contoh'),
          q('b', 'E2', 'pgk', 'Pernyataan apa saja yang termasuk fakta karena dapat diperiksa kebenarannya? Pilihlah semua jawaban yang benar!', ['Kondisi pantai sangat mengkhawatirkan.', 'Bibit ditanam dengan jarak satu meter.', 'Penanaman kali ini lebih berhasil.', 'Kelompok perawat berjumlah dua puluh orang.'], [1, 3], ['Kata "mengkhawatirkan" adalah penilaian kepala desa.', 'Jarak tanam dapat diukur langsung di lapangan.', 'Ini baru harapan warga dan belum terbukti.', 'Jumlah anggota dapat dihitung dan diperiksa.'], 'Tanyakan apakah pernyataan itu bisa diukur, dihitung, atau diperiksa.', 'pengertian'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap berita tersebut!', ['Berita ini memuat kutipan dari narasumber.', 'Angka dalam berita memperjelas masalahnya.', 'Berita ini tidak menyebutkan waktu kegiatan.'], [0, 0, 1], ['Tepat. Ucapan Suryadi dikutip dua kali.', 'Tepat. Mundurnya garis pantai sejauh lima meter menunjukkan besarnya masalah.', 'Tidak tepat. Waktunya adalah Sabtu (18/4) pagi.'], 'Cari bukti di dalam berita untuk setiap penilaian.', 'struktur', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Eksposisi. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'eks', judul: 'Teks Eksposisi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Eksposisi', blok: [
        { jenis: 'teks', isi: 'Kamu ingin sekolah menyediakan lebih banyak ruang baca. Agar kepala sekolah setuju, kata "pokoknya harus" tidak cukup. Kamu perlu pendapat yang jelas dan alasan yang kuat. Itulah inti **teks eksposisi**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menemukan pendapat utama penulis,', 'mengenali tesis, argumentasi, dan penegasan ulang,', 'membedakan fakta dan pendapat,', 'menilai apakah sebuah alasan mendukung pendapat penulis.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks eksposisi?', blok: [
        { jenis: 'teks', isi: 'Teks eksposisi adalah teks yang menyampaikan **pendapat** penulis tentang suatu hal. Pendapat itu diperkuat dengan **alasan dan fakta**.\n\nTujuannya agar pembaca memahami gagasan penulis dan dapat menerimanya dengan masuk akal.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Fakta atau pendapat?', petunjuk: 'Pilih jawaban untuk setiap kalimat.', pilihan: ['Fakta', 'Pendapat'], isi: [
          { t: 'Perpustakaan sekolah buka pukul 07.00 sampai 15.00.', k: 0, b: 'Jam buka dapat diperiksa kebenarannya.' },
          { t: 'Perpustakaan sebaiknya buka sampai sore.', k: 1, b: 'Kata "sebaiknya" menandai saran penulis.' },
          { t: 'Ruang baca itu memiliki dua puluh kursi.', k: 0, b: 'Jumlah kursi dapat dihitung.' },
          { t: 'Membaca di taman jauh lebih menyenangkan.', k: 1, b: 'Rasa senang setiap orang berbeda, jadi ini pendapat.' }] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan teks persuasi', isi: [
          { n: 'Teks eksposisi', d: 'Menjelaskan pendapat agar pembaca **paham** dan dapat menerimanya.', c: 'Sekolah perlu menambah ruang baca karena siswa membutuhkan tempat yang tenang.' },
          { n: 'Teks persuasi', d: 'Membujuk pembaca agar **bertindak**. Kalimat ajakannya terlihat jelas.', c: 'Ayo, luangkan lima belas menit untuk membaca hari ini!' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Tiga bagian yang menyusun teks', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Tesis', a: 'Pembuka', d: 'Menyampaikan pendapat utama penulis tentang suatu masalah.', c: 'Sekolah perlu menambah ruang baca.' },
          { p: 'bagian', n: 'Argumentasi', a: 'Isi', d: 'Berisi alasan, contoh, dan fakta yang mendukung tesis. Biasanya ada lebih dari satu alasan.', c: 'Pertama, perpustakaan hanya memuat dua puluh siswa.' },
          { p: 'tutup', n: 'Penegasan ulang', a: 'Penutup', d: 'Menyampaikan kembali pendapat utama dengan kalimat berbeda. Kadang disertai saran.', c: 'Oleh karena itu, ruang baca baru layak diutamakan.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun paragrafnya', petunjuk: 'Ketuk paragraf sesuai urutan yang benar. Ketuk lagi untuk membatalkan.', acak: [2, 0, 3, 1], isi: [
          'Kantin sekolah sebaiknya menyediakan buah setiap hari.',
          'Alasan pertama, buah mengandung vitamin dan serat yang dibutuhkan tubuh.',
          'Selain sehat, buah lokal juga mudah diperoleh dari pasar terdekat.',
          'Jadi, menyediakan buah di kantin adalah langkah yang bermanfaat dan mungkin dilakukan.'],
          bahas: 'Kalimat pembuka berisi tesis. "Alasan pertama" memulai argumentasi, "selain sehat" melanjutkannya, dan "jadi" menandai penegasan ulang.', bantu: 'Cari pendapat utamanya dulu. Lalu perhatikan kata "pertama", "selain", dan "jadi".' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kata pendapat', d: 'Kata yang menunjukkan penilaian penulis: *sebaiknya, perlu, menurut saya, penting*.', c: 'Sekolah **perlu** menambah ruang baca.' },
          { n: 'Konjungsi sebab-akibat', d: 'Menghubungkan alasan dan akibat: *karena, sehingga, oleh karena itu*.', c: 'Ruangnya sempit **sehingga** siswa harus bergantian.' },
          { n: 'Kata urutan alasan', d: 'Menyusun alasan agar mudah diikuti: *pertama, selain itu, terakhir*.', c: '**Selain itu**, suasananya lebih tenang.' },
          { n: 'Istilah', d: 'Kata khusus dalam bidang tertentu, misalnya pendidikan atau kesehatan.', c: '**Literasi** adalah kemampuan mengolah informasi.' },
          { n: 'Kata kerja mental', d: 'Kata kerja yang menunjukkan kegiatan berpikir: *memahami, menyadari, berpendapat*.', c: 'Banyak guru **berpendapat** serupa.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Jalan itu ramai', z: 'siswa perlu menyeberang dengan hati-hati.', o: ['padahal', 'sehingga', 'meskipun'], k: 1, b: '"Sehingga" menghubungkan sebab dengan akibatnya.' },
          { a: 'Sekolah', z: 'menyediakan tempat sampah terpilah.', o: ['sebaiknya', 'kemarin', 'ternyata'], k: 0, b: '"Sebaiknya" menandai pendapat berupa saran.' },
          { a: 'Alasan pertama adalah kesehatan.', z: ', biayanya juga murah.', o: ['Akibatnya', 'Sebaliknya', 'Selain itu'], k: 2, b: '"Selain itu" menambahkan alasan yang searah.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Ruang Baca untuk Semua', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Ruang Baca untuk Semua', sumber: 'Teks dan data di dalamnya rekaan, disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Tesis', b: 'Paragraf ini menyampaikan pendapat utama penulis.', t: 'Membaca memerlukan tempat yang nyaman. Sayangnya, tempat seperti itu masih terbatas di sekolah kami. [[Menurut saya|menurut]], sekolah [[perlu|perlu]] menambah ruang baca.' },
          { p: 'bagian', n: 'Argumentasi 1', b: 'Paragraf ini memberi alasan pertama dan didukung angka.', t: '[[Pertama|pertama]], perpustakaan kami hanya memuat [[dua puluh siswa|angka]]. Jumlah siswa sekolah kami mencapai enam ratus orang. Saat istirahat, banyak siswa tidak mendapat tempat duduk.' },
          { p: 'bagian', n: 'Argumentasi 2', b: 'Paragraf ini menambahkan alasan kedua.', t: '[[Selain itu|selain]], ruang baca tidak harus mahal. Sudut kelas atau selasar dapat dimanfaatkan [[karena|karena]] tempat itu sering kosong. Rak bekas masih bisa dipakai setelah diperbaiki.' },
          { p: 'tutup', n: 'Penegasan ulang', b: 'Paragraf ini mengulang pendapat utama dengan kalimat berbeda.', t: '[[Oleh karena itu|oleh]], ruang baca tambahan layak diutamakan. Dengan tempat yang cukup, kegiatan [[literasi|literasi]] dapat berjalan setiap hari.' }],
          catatan: { menurut: ['Menurut saya', 'Penanda pendapat penulis.'], perlu: ['perlu', 'Kata pendapat. Menunjukkan bahwa penulis menganggap hal ini penting.'], pertama: ['Pertama', 'Kata urutan alasan. Menandai awal argumentasi.'], angka: ['dua puluh siswa', 'Fakta berupa angka. Memperkuat alasan penulis.'], selain: ['Selain itu', 'Konjungsi yang menambahkan alasan.'], karena: ['karena', 'Konjungsi sebab.'], oleh: ['Oleh karena itu', 'Konjungsi yang mengantar simpulan.'], literasi: ['literasi', 'Istilah bidang pendidikan, yaitu kemampuan memahami dan mengolah informasi.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Berjalan Kaki ke Sekolah', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Setiap pagi, jalan depan sekolah dipenuhi kendaraan. Banyak siswa diantar walaupun rumahnya cukup dekat. Siswa yang tinggal dekat sebaiknya berjalan kaki. Kebiasaan sederhana ini membawa banyak manfaat.',
            'Pertama, berjalan kaki menyehatkan tubuh. Jantung bekerja lebih aktif saat kita berjalan. Otot kaki juga menjadi lebih kuat. Banyak pelajar duduk berjam-jam di dalam kelas. Karena itu, mereka memerlukan gerak tambahan setiap hari.',
            'Kedua, kebiasaan ini mengurangi kemacetan dan polusi. Setiap kendaraan bermotor mengeluarkan gas buang. Gas buang menurunkan kualitas udara di sekitar sekolah. Jumlah kendaraan berkurang apabila banyak siswa berjalan. Udara menjadi lebih bersih dan jalan lebih lengang.',
            'Ketiga, berjalan kaki melatih kemandirian. Siswa belajar mengatur waktu keberangkatan sendiri. Mereka juga mengenal lingkungan dan menyapa tetangga. Berjalan bersama teman mempererat rasa kebersamaan. Pengalaman seperti ini sulit diperoleh dari dalam mobil.',
            'Tentu saja, keselamatan harus tetap diutamakan. Sebagian jalan belum memiliki trotoar yang layak. Pemerintah desa perlu memperbaiki jalur pejalan kaki. Sekolah dapat menempatkan petugas penyeberangan di gerbang. Orang tua dapat mengatur kelompok berjalan bersama. Siswa pun harus menaati rambu lalu lintas.',
            'Singkatnya, berjalan kaki menyehatkan dan ramah lingkungan. Biayanya tidak ada dan manfaatnya terasa langsung. Kebiasaan ini layak didukung oleh semua pihak. Perubahan besar dapat dimulai dari langkah kecil. Udara bersih akan dinikmati oleh seluruh warga.'] },
          b: { judul: 'Jauhkan Layar Sebelum Tidur', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Gawai sudah menjadi bagian dari kehidupan remaja. Kita memakainya untuk belajar dan mencari hiburan. Namun, penggunaan gawai menjelang tidur perlu dibatasi. Satu jam tanpa layar sudah cukup membantu tubuh kita.',
            'Alasan pertama berkaitan dengan kualitas tidur. Layar gawai memancarkan cahaya yang terang. Cahaya itu dapat menunda rasa kantuk. Akibatnya, remaja tidur lebih larut dari seharusnya. Padahal, remaja memerlukan tidur delapan sampai sepuluh jam. Tidur yang cukup membantu otak menyimpan pelajaran.',
            'Alasan kedua berkaitan dengan ketenangan pikiran. Pesan dan video terus bermunculan tanpa henti. Pikiran kita ikut sibuk mengikuti semuanya. Kita pun menjadi sulit beristirahat dengan tenang. Tanpa layar, pikiran memiliki waktu untuk melambat.',
            'Alasan ketiga berkaitan dengan hubungan keluarga. Malam hari sering menjadi satu-satunya waktu berkumpul. Sayangnya, setiap orang sibuk menatap layarnya sendiri. Percakapan hangat akhirnya menjadi semakin jarang terjadi. Waktu tanpa layar membuka ruang untuk bercerita.',
            'Sebagian orang menganggap pembatasan ini sulit dilakukan. Mereka memakai gawai sebagai alarm pagi. Masalah itu dapat diatasi dengan jam beker. Gawai dapat disimpan di luar kamar tidur. Kebiasaan lama dapat diganti dengan membaca buku.',
            'Jadi, membatasi layar pada malam hari sangat bermanfaat. Tidur lebih nyenyak dan pikiran lebih tenang. Keluarga pun memiliki waktu untuk saling mendengarkan. Kebiasaan baik ini dapat kita mulai malam ini.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Pihak mana yang disarankan memperbaiki jalur pejalan kaki?', ['Pemerintah desa', 'Petugas sekolah', 'Orang tua siswa', 'Warga setempat'], [0], ['Saran ini tertulis jelas di paragraf 5.', 'Petugas sekolah disarankan berjaga di gerbang.', 'Orang tua disarankan mengatur kelompok berjalan.', 'Warga disebut sebagai pihak yang menikmati udara bersih.'], 'Baca saran untuk setiap pihak di paragraf 5.', 'contoh'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Semua jalan sudah memiliki trotoar yang layak.', 'Berjalan kaki membuat otot kaki lebih kuat.', 'Siswa dapat menyapa tetangga saat berjalan.'], [1, 0, 0], ['Tidak sesuai. Sebagian jalan belum memiliki trotoar yang layak.', 'Sesuai. Pernyataan ini tertulis di paragraf 2.', 'Sesuai. Pernyataan ini tertulis di paragraf 4.'], 'Cocokkan setiap pernyataan dengan paragraf 2, 4, dan 5.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi kerangka teks dengan menjodohkan setiap paragraf dan gagasannya!', ['Melatih kemandirian siswa', 'Menyehatkan tubuh', 'Saran berjalan kaki', 'Mengurangi kemacetan dan polusi'], [2, 1, 3, 0], ['Paragraf 1 berisi tesis, yaitu saran agar siswa berjalan kaki.', 'Paragraf 2 membahas jantung dan otot.', 'Paragraf 3 membahas kendaraan dan udara.', 'Paragraf 4 membahas cara siswa mengatur waktu sendiri.'], 'Perhatikan kalimat pertama setiap paragraf.', 'struktur', { kiri: ['Paragraf 1', 'Paragraf 2', 'Paragraf 3', 'Paragraf 4'] }),
          q('a', 'I1', 'pg', 'Apa pendapat utama penulis dalam teks tersebut?', ['Trotoar di desa sebaiknya segera diperlebar.', 'Kendaraan bermotor sebaiknya segera dilarang.', 'Siswa yang rumahnya dekat sebaiknya berjalan kaki.', 'Orang tua sebaiknya mengantar siswa setiap pagi.'], [2], ['Perbaikan jalur hanya saran tambahan di paragraf 5.', 'Penulis tidak meminta kendaraan dilarang.', 'Kalimat ini adalah tesis yang didukung oleh tiga alasan.', 'Pendapat ini berlawanan dengan saran penulis.'], 'Tesis biasanya ada di paragraf pertama dan didukung semua alasan.', 'struktur'),
          q('a', 'T1', 'isian', 'Apa istilah untuk bagian teks eksposisi yang berisi alasan-alasan penulis?', null, ['argumentasi', 'argumen', 'rangkaian argumen'], ['Tesis berisi pendapat utama, sedangkan argumentasi berisi alasan yang mendukungnya.'], 'Ingat tiga bagian teks pada langkah Struktur.', 'struktur'),
          q('a', 'I2', 'pg', 'Mengapa penulis menyebutkan bahwa pelajar duduk berjam-jam di kelas?', ['Untuk menunjukkan kursi kelas kurang nyaman', 'Untuk menjelaskan perlunya gerak tambahan', 'Untuk membandingkan jam belajar setiap sekolah', 'Untuk menyarankan pengurangan jam pelajaran'], [1], ['Teks tidak membahas kenyamanan kursi.', 'Kalimat berikutnya menyatakan bahwa pelajar memerlukan gerak tambahan.', 'Teks tidak menyebut sekolah lain.', 'Penulis tidak meminta jam pelajaran dikurangi.'], 'Baca kalimat setelahnya yang dimulai dengan "Karena itu".', 'bahasa'),
          q('a', 'I1', 'pgk', 'Gagasan apa saja yang mendukung manfaat berjalan kaki bagi lingkungan? Pilihlah semua jawaban yang benar!', ['Jumlah kendaraan berkurang.', 'Jantung bekerja lebih aktif.', 'Siswa belajar mengatur waktu.', 'Udara menjadi lebih bersih.'], [0, 3], ['Kendaraan yang berkurang membuat gas buang berkurang.', 'Gagasan ini mendukung manfaat kesehatan.', 'Gagasan ini mendukung manfaat kemandirian.', 'Udara bersih adalah manfaat langsung bagi lingkungan.'], 'Pisahkan alasan kesehatan, lingkungan, dan kemandirian.', 'contoh'),
          q('b', 'I2', 'pg', 'Apa hubungan antara cahaya layar dan waktu tidur remaja?', ['Cahaya layar membuat remaja bangun lebih pagi.', 'Cahaya layar menambah lama waktu tidur remaja.', 'Cahaya layar mempercepat datangnya rasa kantuk.', 'Cahaya layar menunda kantuk sehingga tidur larut.'], [3], ['Teks tidak menghubungkan cahaya dengan bangun pagi.', 'Tidur yang larut justru dapat mengurangi waktu tidur.', 'Pernyataan ini terbalik. Kantuk justru tertunda.', 'Urutan sebab-akibat ini tertulis di paragraf 2.'], 'Ikuti kata "Akibatnya" di paragraf 2.', 'bahasa'),
          q('b', 'E2', 'pgk', 'Kalimat apa saja dari teks yang termasuk pendapat penulis? Pilihlah semua jawaban yang benar!', ['Layar gawai memancarkan cahaya yang terang.', 'Penggunaan gawai menjelang tidur perlu dibatasi.', 'Mereka memakai gawai sebagai alarm pagi.', 'Membatasi layar pada malam hari sangat bermanfaat.'], [1, 3], ['Cahaya layar dapat diamati, jadi ini fakta.', 'Kata "perlu" menunjukkan pandangan penulis.', 'Kebiasaan ini dapat diamati dan ditanyakan, jadi ini fakta.', 'Kata "sangat bermanfaat" menunjukkan penilaian penulis.'], 'Cari kata yang menunjukkan penilaian, seperti "perlu" dan "sangat".', 'pengertian'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Setiap alasan mendukung pendapat utama penulis.', 'Penulis menanggapi pandangan yang berbeda.', 'Penutup teks bertentangan dengan tesisnya.'], [0, 0, 1], ['Tepat. Tidur, ketenangan, dan keluarga menjadi alasan pembatasan layar.', 'Tepat. Paragraf 5 menanggapi orang yang menganggap pembatasan ini sulit.', 'Tidak tepat. Penutup justru menegaskan kembali tesis.'], 'Bandingkan paragraf pertama, paragraf 5, dan paragraf terakhir.', 'struktur', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Eksplanasi. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'ekp', judul: 'Teks Eksplanasi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Eksplanasi', blok: [
        { jenis: 'teks', isi: 'Hujan baru saja reda, lalu muncul lengkungan warna-warni di langit. Mengapa pelangi muncul, dan bagaimana prosesnya? Teks yang menjawab pertanyaan **mengapa** dan **bagaimana** seperti ini disebut **teks eksplanasi**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menemukan sebab dan akibat suatu peristiwa,', 'mengenali bagian-bagian teks eksplanasi,', 'mengurutkan tahap terjadinya suatu peristiwa,', 'menilai apakah sebuah penjelasan masuk akal.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks eksplanasi?', blok: [
        { jenis: 'teks', isi: 'Teks eksplanasi adalah teks yang menjelaskan **proses terjadinya** suatu peristiwa. Peristiwa itu disebut **fenomena**.\n\nFenomenanya bisa berupa peristiwa alam, seperti pelangi, atau peristiwa sosial, seperti kemacetan. Penjelasannya berdasarkan fakta dan hubungan sebab-akibat.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Sebab atau akibat?', petunjuk: 'Perhatikan bagian yang bercetak tebal.', pilihan: ['Sebab', 'Akibat'], isi: [
          { t: 'Jalan licin karena **hujan turun semalaman**.', k: 0, b: 'Hujan membuat jalan licin, jadi hujan adalah sebab.' },
          { t: 'Saluran air tersumbat sehingga **air meluap ke jalan**.', k: 1, b: 'Kata "sehingga" diikuti oleh akibat.' },
          { t: '**Lilin meleleh** akibat panas api.', k: 1, b: 'Panas api adalah sebab, dan lilin yang meleleh adalah akibat.' },
          { t: '**Matahari memanaskan laut**, lalu air menguap.', k: 0, b: 'Pemanasan terjadi lebih dulu dan membuat air menguap.' }] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan teks prosedur', isi: [
          { n: 'Teks eksplanasi', d: 'Menjelaskan proses yang **terjadi**, baik di alam maupun di masyarakat.', c: 'Uap air naik, mendingin, lalu membentuk awan.' },
          { n: 'Teks prosedur', d: 'Menjelaskan langkah yang harus **dilakukan** pembaca.', c: 'Tuang air ke dalam panci, lalu nyalakan kompor.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Tiga bagian yang menyusun teks', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Pernyataan umum', a: 'Pembuka', d: 'Mengenalkan fenomena yang akan dijelaskan.', c: 'Pelangi adalah lengkungan cahaya berwarna di langit.' },
          { p: 'bagian', n: 'Deret penjelas', a: 'Isi', d: 'Menjelaskan sebab atau tahap terjadinya fenomena secara berurutan.', c: 'Cahaya masuk ke dalam titik air, lalu dibelokkan.' },
          { p: 'tutup', n: 'Interpretasi', a: 'Penutup', d: 'Berisi simpulan atau pandangan penulis tentang fenomena itu. Bagian ini boleh tidak ada.', c: 'Jadi, pelangi adalah hasil kerja sama cahaya dan air.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun prosesnya', petunjuk: 'Ketuk tahap terjadinya hujan sesuai urutan. Ketuk lagi untuk membatalkan.', acak: [3, 1, 0, 2], isi: [
          'Matahari memanaskan permukaan laut, danau, dan sungai.',
          'Akibat panas itu, sebagian air menguap dan naik ke udara.',
          'Di tempat yang tinggi, uap itu mendingin dan membentuk awan.',
          'Titik-titik air di awan bergabung menjadi berat, lalu jatuh sebagai hujan.'],
          bahas: 'Setiap tahap menjadi sebab bagi tahap berikutnya. "Panas itu" merujuk pada pemanasan matahari, dan "uap itu" merujuk pada air yang menguap.', bantu: 'Perhatikan frasa "panas itu" dan "uap itu". Keduanya merujuk pada kalimat sebelumnya.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Konjungsi sebab-akibat', d: 'Menghubungkan sebab dan akibat: *karena, sebab, sehingga, akibatnya*.', c: 'Udara mendingin **sehingga** terbentuk embun.' },
          { n: 'Konjungsi waktu', d: 'Menunjukkan urutan proses: *ketika, setelah, kemudian, akhirnya*.', c: '**Setelah** itu, cahaya terurai menjadi warna.' },
          { n: 'Istilah ilmiah', d: 'Kata khusus dari bidang ilmu tertentu.', c: 'Pembelokan cahaya disebut **pembiasan**.' },
          { n: 'Kata benda fenomena', d: 'Kata yang menamai peristiwa: *pelangi, gempa, kemacetan*.', c: '**Gerhana** terjadi beberapa kali setahun.' },
          { n: 'Kata kerja proses', d: 'Menunjukkan perubahan yang terjadi: *menguap, membeku, membesar*.', c: 'Air **menguap** karena panas.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Es mencair', z: 'suhu udara naik.', o: ['sehingga', 'agar', 'karena'], k: 2, b: 'Suhu yang naik adalah sebab, jadi konjungsinya "karena".' },
          { a: 'Awan terbentuk.', z: ', hujan turun membasahi bumi.', o: ['Kemudian', 'Sebaliknya', 'Misalnya'], k: 0, b: '"Kemudian" menunjukkan urutan proses.' },
          { a: 'Perubahan air menjadi uap disebut', z: '.', o: ['pembekuan', 'penguapan', 'pencairan'], k: 1, b: 'Penguapan adalah istilah ilmiah untuk perubahan cair menjadi gas.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Terjadinya Pelangi', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Terjadinya Pelangi', sumber: 'Teks disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Pernyataan umum', b: 'Paragraf ini mengenalkan fenomena pelangi.', t: '[[Pelangi|pelangi]] adalah lengkungan warna-warni di langit. Pelangi dapat terlihat [[ketika|ketika]] matahari bersinar dan titik hujan masih ada di udara.' },
          { p: 'bagian', n: 'Deret penjelas: cahaya masuk', b: 'Paragraf ini menjelaskan tahap awal proses.', t: 'Cahaya matahari tampak putih, tetapi sebenarnya terdiri atas banyak warna. Saat masuk ke titik air, cahaya itu dibelokkan. Peristiwa ini disebut [[pembiasan|bias]].' },
          { p: 'bagian', n: 'Deret penjelas: warna terurai', b: 'Paragraf ini menjelaskan tahap berikutnya sampai warna terlihat.', t: 'Setiap warna dibelokkan dengan sudut yang berbeda [[sehingga|sehingga]] warna-warna itu [[terurai|urai]]. Cahaya lalu [[dipantulkan|pantul]] oleh bagian belakang titik air. [[Setelah itu|setelah]], cahaya keluar menuju mata kita.' },
          { p: 'tutup', n: 'Interpretasi', b: 'Paragraf ini berisi simpulan dan saran penulis.', t: 'Jadi, pelangi terbentuk [[karena|karena]] cahaya matahari bertemu dengan titik air. Untuk melihatnya, berdirilah membelakangi matahari setelah hujan.' }],
          catatan: { pelangi: ['Pelangi', 'Kata benda fenomena. Inilah peristiwa yang dijelaskan dalam teks.'], ketika: ['ketika', 'Konjungsi waktu.'], bias: ['pembiasan', 'Istilah ilmiah. Artinya pembelokan cahaya saat berpindah dari satu zat ke zat lain.'], sehingga: ['sehingga', 'Konjungsi akibat.'], urai: ['terurai', 'Kata kerja proses. Artinya terpisah menjadi bagian-bagian.'], pantul: ['dipantulkan', 'Kata kerja proses dalam bentuk pasif.'], setelah: ['Setelah itu', 'Konjungsi waktu yang menunjukkan urutan.'], karena: ['karena', 'Konjungsi sebab.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Mengapa Guntur Terdengar Setelah Kilat?', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Kilat dan guntur sering muncul saat badai. Kita biasanya melihat kilat terlebih dahulu. Beberapa saat kemudian, guntur terdengar bergemuruh. Padahal, keduanya terjadi hampir bersamaan.',
            'Peristiwa ini berawal di dalam awan badai. Butiran es dan titik air saling bertabrakan. Tabrakan itu menimbulkan muatan listrik di awan. Muatan positif biasanya berkumpul di bagian atas. Muatan negatif berkumpul di bagian bawah. Perbedaan muatan itu makin lama makin besar. Akhirnya, listrik mengalir dan tampak sebagai kilat.',
            'Aliran listrik itu memanaskan udara di sekitarnya. Pemanasan terjadi dengan sangat cepat dan kuat. Akibatnya, udara memuai secara tiba-tiba. Udara yang memuai menimbulkan gelombang kejut. Gelombang itulah yang kita dengar sebagai guntur.',
            'Kilat terlihat lebih dahulu karena perbedaan kecepatan. Cahaya merambat sangat cepat di udara. Cahaya kilat sampai ke mata hampir seketika. Sebaliknya, bunyi merambat jauh lebih lambat. Bunyi memerlukan sekitar tiga detik setiap kilometer. Karena itu, guntur tiba setelah kilat.',
            'Selisih waktu itu dapat membantu kita. Hitunglah detik antara kilat dan guntur. Bagilah hasilnya dengan angka tiga. Hasilnya adalah perkiraan jarak petir dalam kilometer. Misalnya, selisih enam detik berarti dua kilometer.',
            'Selisih waktu yang pendek menandakan petir dekat. Segeralah berlindung di dalam bangunan yang kokoh. Jauhi pohon tinggi, lapangan terbuka, dan tiang logam. Dengan memahami prosesnya, kita dapat lebih waspada.'] },
          b: { judul: 'Mengapa Potongan Apel Menjadi Cokelat?', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Apel segar memiliki daging buah berwarna putih kekuningan. Warnanya berubah setelah apel dipotong dan dibiarkan. Permukaannya perlahan-lahan berubah menjadi cokelat. Perubahan ini dikenal sebagai pencokelatan enzimatis.',
            'Daging apel tersusun atas banyak sel kecil. Di dalam sel terdapat senyawa bernama fenol. Sel apel juga menyimpan enzim tertentu. Enzim adalah zat yang mempercepat suatu reaksi. Pada apel utuh, fenol dan enzim terpisah.',
            'Pisau merusak dinding sel ketika memotong apel. Fenol dan enzim akhirnya bertemu. Pada saat yang sama, oksigen dari udara masuk. Enzim membantu fenol bereaksi dengan oksigen. Reaksi itu menghasilkan zat berwarna cokelat. Makin lama dibiarkan, warnanya makin gelap.',
            'Proses ini dapat diperlambat dengan beberapa cara. Pertama, permukaan apel dapat dilumuri air jeruk nipis. Asam dalam jeruk nipis menghambat kerja enzim. Kedua, potongan apel dapat disimpan di lemari pendingin. Suhu rendah membuat reaksi berjalan lebih lambat. Ketiga, apel dapat direndam dalam air. Air mengurangi pertemuan apel dengan oksigen.',
            'Peristiwa serupa terjadi pada pisang, kentang, dan terung. Kecepatannya berbeda untuk setiap jenis bahan. Jumlah fenol dan enzimnya memang tidak sama. Beberapa jenis apel bahkan lebih lambat berubah warna.',
            'Apel yang baru mencokelat umumnya masih aman dimakan. Rasanya mungkin sedikit berubah dan teksturnya melunak. Namun, buah berjamur atau berbau asam sebaiknya dibuang. Jadi, warna cokelat bukan selalu tanda buah busuk.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Berapa waktu yang diperlukan bunyi untuk menempuh satu kilometer?', ['Sekitar satu detik', 'Sekitar dua detik', 'Sekitar tiga detik', 'Sekitar enam detik'], [2], ['Waktu ini lebih singkat daripada yang tertulis di teks.', 'Angka dua muncul sebagai jarak dalam contoh hitungan.', 'Waktu ini tertulis di paragraf 4.', 'Enam detik adalah selisih waktu dalam contoh hitungan.'], 'Cari kata "kilometer" di paragraf 4.', 'contoh'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Muatan negatif biasanya berkumpul di bawah awan.', 'Bunyi merambat lebih cepat daripada cahaya.', 'Udara memuai karena dipanaskan aliran listrik.'], [0, 1, 0], ['Sesuai. Pernyataan ini tertulis di paragraf 2.', 'Tidak sesuai. Bunyi merambat jauh lebih lambat.', 'Sesuai. Pernyataan ini tertulis di paragraf 3.'], 'Cocokkan setiap pernyataan dengan paragraf 2, 3, dan 4.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi bagan proses dengan menjodohkan urutan dan peristiwanya!', ['Listrik mengalir sebagai kilat', 'Butiran es dan titik air bertabrakan', 'Udara memuai dan berbunyi', 'Muatan listrik berkumpul di awan'], [1, 3, 0, 2], ['Proses dimulai dari tabrakan di dalam awan.', 'Tabrakan menimbulkan muatan listrik.', 'Perbedaan muatan yang besar membuat listrik mengalir.', 'Panas dari listrik membuat udara memuai dan terdengar sebagai guntur.'], 'Ikuti urutan sebab-akibat di paragraf 2 dan 3.', 'struktur', { kiri: ['Tahap 1', 'Tahap 2', 'Tahap 3', 'Tahap 4'] }),
          q('a', 'I2', 'pg', 'Mengapa kilat terlihat sebelum guntur terdengar?', ['Kilat selalu terjadi di tempat yang lebih dekat.', 'Kilat muncul beberapa detik sebelum guntur.', 'Suara guntur tertahan oleh awan yang tebal.', 'Cahaya merambat lebih cepat daripada bunyi.'], [3], ['Kilat dan guntur berasal dari tempat yang sama.', 'Paragraf 1 menyebut keduanya terjadi hampir bersamaan.', 'Teks tidak menyebut awan sebagai penahan suara.', 'Perbedaan kecepatan ini dijelaskan di paragraf 4.'], 'Baca alasan yang diberikan di awal paragraf 4.', 'bahasa'),
          q('b', 'T1', 'isian', 'Apa istilah dalam teks untuk zat yang mempercepat suatu reaksi?', null, ['enzim'], ['Fenol adalah senyawa yang bereaksi, sedangkan enzim adalah zat yang mempercepat reaksinya.'], 'Cari pengertian istilah ini di paragraf 2.', 'bahasa'),
          q('a', 'I2', 'pg', 'Adi melihat kilat dan mendengar guntur sembilan detik kemudian. Berapa perkiraan jarak petir itu?', ['Dua kilometer', 'Tiga kilometer', 'Enam kilometer', 'Sembilan kilometer'], [1], ['Dua kilometer sesuai untuk selisih enam detik.', 'Sembilan dibagi tiga adalah tiga kilometer.', 'Angka ini hasil pengurangan, padahal teks meminta pembagian.', 'Angka ini adalah selisih waktunya dan belum dibagi tiga.'], 'Pakai cara menghitung di paragraf 5.', 'contoh'),
          q('b', 'I1', 'pgk', 'Tindakan apa saja yang memperlambat perubahan warna apel? Pilihlah semua jawaban yang benar!', ['Merendam potongan apel dalam air', 'Membiarkan apel di udara terbuka', 'Memotong apel menjadi lebih kecil', 'Menyimpan apel di lemari pendingin'], [0, 3], ['Air mengurangi pertemuan apel dengan oksigen.', 'Udara terbuka justru menyediakan banyak oksigen.', 'Potongan kecil membuat lebih banyak sel rusak.', 'Suhu rendah membuat reaksi berjalan lebih lambat.'], 'Hubungkan setiap tindakan dengan oksigen, enzim, atau suhu.', 'contoh'),
          q('b', 'I2', 'pg', 'Apa yang paling mungkin terjadi jika fenol dan enzim tidak pernah bertemu?', ['Daging apel tetap berwarna terang.', 'Dinding sel apel menjadi rusak.', 'Rasa apel berubah menjadi asam.', 'Suhu apel turun dengan cepat.'], [0], ['Pencokelatan terjadi setelah fenol dan enzim bertemu, jadi warnanya tetap terang.', 'Dinding sel rusak karena pisau, bukan karena zat itu terpisah.', 'Teks tidak menghubungkan rasa asam dengan pertemuan zat itu.', 'Suhu apel tidak bergantung pada fenol dan enzim.'], 'Bandingkan keadaan apel utuh dan apel yang dipotong.', 'pengertian'),
          q('b', 'E2', 'pgk', 'Dita membuang apel yang baru mencokelat karena mengira apel itu busuk. Penilaian apa saja yang tepat berdasarkan teks? Pilihlah semua jawaban yang benar!', ['Tindakan Dita tepat karena semua warna cokelat berbahaya.', 'Tindakan Dita kurang tepat karena apel itu umumnya aman.', 'Dita sebaiknya memeriksa jamur dan bau asam lebih dahulu.', 'Dita sebaiknya menunggu sampai warna cokelatnya hilang.'], [1, 2], ['Teks menyebut warna cokelat bukan selalu tanda busuk.', 'Paragraf terakhir menyebut apel yang baru mencokelat umumnya masih aman.', 'Jamur dan bau asam adalah tanda buah yang sebaiknya dibuang.', 'Warna cokelat makin gelap jika dibiarkan, bukan hilang.'], 'Bandingkan tindakan Dita dengan penjelasan di paragraf terakhir.', 'contoh'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Teks menjelaskan proses secara berurutan.', 'Teks membujuk pembaca membeli apel.', 'Istilah enzim dijelaskan dengan bahasa sederhana.'], [0, 1, 0], ['Tepat. Teks menjelaskan keadaan sel, pemotongan, lalu reaksinya.', 'Tidak tepat. Teks hanya menjelaskan perubahan warna dan cara memperlambatnya.', 'Tepat. Enzim dijelaskan sebagai zat yang mempercepat reaksi.'], 'Cari bukti di dalam teks untuk setiap penilaian.', 'struktur', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Persuasi. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'per', judul: 'Teks Persuasi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Persuasi', blok: [
        { jenis: 'teks', isi: '"Ayo, bawa botol minummu sendiri!" Kalimat ini mengajakmu melakukan sesuatu. Namun, ajakan saja belum tentu berhasil. Pembaca juga perlu tahu alasannya. Teks yang membujuk dengan alasan disebut **teks persuasi**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menemukan kalimat ajakan dan alasannya,', 'mengenali bagian-bagian teks persuasi,', 'mengenali kata yang bersifat membujuk,', 'menilai apakah sebuah bujukan masuk akal.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks persuasi?', blok: [
        { jenis: 'teks', isi: 'Teks persuasi adalah teks yang **membujuk pembaca** agar melakukan sesuatu yang diinginkan penulis.\n\nBujukan yang baik memakai alasan dan fakta, bukan paksaan atau kebohongan. Contohnya iklan layanan masyarakat, poster kampanye, dan pidato ajakan.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Ajakan atau bukan?', petunjuk: 'Pilih "Ajakan" jika kalimat membujuk pembaca untuk bertindak.', pilihan: ['Ajakan', 'Bukan'], isi: [
          { t: 'Mari kita rawat taman sekolah bersama-sama!', k: 0, b: 'Kata "mari" menandai ajakan.' },
          { t: 'Taman sekolah memiliki dua belas pohon.', k: 1, b: 'Kalimat ini memberi informasi berupa jumlah.' },
          { t: 'Jadilah bagian dari gerakan sekolah bersih.', k: 0, b: 'Kata "jadilah" mengajak pembaca untuk ikut serta.' },
          { t: 'Petugas menyapu halaman setiap pagi.', k: 1, b: 'Kalimat ini hanya menyampaikan kegiatan petugas.' }] },
        { jenis: 'banding', judul: 'Bujukan yang baik dan yang perlu diwaspadai', isi: [
          { n: 'Bujukan yang baik', d: 'Alasannya **masuk akal** dan dapat diperiksa.', c: 'Bawalah botol sendiri. Kamu dapat mengurangi sampah plastik setiap hari.' },
          { n: 'Bujukan yang menyesatkan', d: 'Janjinya **berlebihan** atau memakai rasa takut.', c: 'Minum ini sekarang, dan kamu pasti pintar dalam semalam!' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Empat bagian yang menyusun teks', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Pengenalan isu', a: 'Pembuka', d: 'Mengenalkan masalah yang akan dibahas.', c: 'Sampah botol plastik menumpuk di kantin kita.' },
          { p: 'bagian', n: 'Rangkaian argumen', a: 'Alasan', d: 'Berisi pendapat dan fakta yang membuat pembaca yakin.', c: 'Satu botol isi ulang dapat dipakai berkali-kali.' },
          { p: 'puncak', n: 'Pernyataan ajakan', a: 'Ajakan', d: 'Inti teks persuasi. Berisi ajakan yang jelas, baik tersurat maupun tersirat.', c: 'Ayo, bawa botol minummu mulai besok!' },
          { p: 'tutup', n: 'Penegasan kembali', a: 'Penutup', d: 'Menguatkan ajakan dengan ringkas agar diingat pembaca.', c: 'Botol kecilmu membuat perubahan besar.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun paragrafnya', petunjuk: 'Ketuk paragraf sesuai urutan yang benar. Ketuk lagi untuk membatalkan.', acak: [1, 3, 0, 2], isi: [
          'Banyak tanaman di taman kelas kita layu dan mengering.',
          'Padahal, tanaman itu hanya memerlukan segelas air setiap pagi.',
          'Karena itu, mari kita buat jadwal menyiram mulai minggu ini!',
          'Dengan jadwal tersebut, taman kelas akan kembali hijau.'],
          bahas: 'Teks dibuka dengan masalah, lalu diberi alasan. Ajakan muncul setelah pembaca memahami masalahnya. Frasa "jadwal tersebut" merujuk pada jadwal dalam ajakan.', bantu: 'Mulailah dari masalahnya. Frasa "jadwal tersebut" harus muncul setelah jadwal disebutkan.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kata ajakan', d: 'Kata yang langsung mengajak pembaca: *ayo, mari, yuk*.', c: '**Mari** kita mulai dari diri sendiri.' },
          { n: 'Kata keharusan', d: 'Kata yang menekankan pentingnya tindakan: *harus, perlu, sebaiknya*.', c: 'Kita **harus** menjaga sungai ini.' },
          { n: 'Kalimat perintah halus', d: 'Meminta pembaca bertindak dengan santun. Sering memakai akhiran *-lah*.', c: '**Bawalah** botol minum dari rumah.' },
          { n: 'Kata ganti kita', d: 'Membuat pembaca merasa terlibat bersama penulis.', c: 'Sekolah ini milik **kita**.' },
          { n: 'Kata penguat perasaan', d: 'Kata yang menyentuh perasaan pembaca: *peduli, bangga, sayang*.', c: 'Tunjukkan bahwa kamu **peduli**.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: '', z: 'kita hemat air mulai hari ini!', o: ['Mari', 'Andai', 'Ketika'], k: 0, b: '"Mari" adalah kata ajakan.' },
          { a: '', z: 'sampah sesuai jenisnya.', o: ['Terbuang', 'Membuangi', 'Buanglah'], k: 2, b: 'Akhiran "-lah" membuat perintah terdengar lebih halus.' },
          { a: 'Lingkungan bersih adalah tanggung jawab', z: 'bersama.', o: ['mereka', 'kita', 'dia'], k: 1, b: '"Kita" melibatkan penulis dan pembaca sekaligus.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Bawa Botol Minummu', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Bawa Botol Minummu', sumber: 'Teks dan data di dalamnya rekaan, disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Pengenalan isu', b: 'Paragraf ini mengenalkan masalah sampah plastik di sekolah.', t: 'Setiap siang, tempat sampah kantin [[kita|kita]] penuh dengan botol plastik. Sebagian botol bahkan tercecer sampai ke selokan.' },
          { p: 'bagian', n: 'Rangkaian argumen', b: 'Paragraf ini memberi fakta dan alasan agar pembaca yakin.', t: 'Dalam satu hari, petugas mengumpulkan [[sekitar dua ratus botol|angka]]. Plastik sulit terurai [[sehingga|sehingga]] mencemari tanah dalam waktu lama. Padahal, sekolah sudah menyediakan air minum isi ulang.' },
          { p: 'puncak', n: 'Pernyataan ajakan', b: 'Paragraf ini berisi inti teks, yaitu ajakan untuk bertindak.', t: '[[Ayo|ayo]], bawa botol minum dari rumah! [[Isilah|lah]] di keran air minum dekat perpustakaan. Kita [[harus|harus]] mulai sekarang, bukan menunggu orang lain.' },
          { p: 'tutup', n: 'Penegasan kembali', b: 'Paragraf ini menguatkan ajakan dengan kalimat yang mudah diingat.', t: 'Tunjukkan bahwa kita [[peduli|peduli]]. Satu botol di tasmu berarti satu sampah lebih sedikit di bumi.' }],
          catatan: { kita: ['kita', 'Kata ganti yang melibatkan pembaca.'], angka: ['sekitar dua ratus botol', 'Fakta berupa angka. Membuat masalah terasa nyata.'], sehingga: ['sehingga', 'Konjungsi akibat.'], ayo: ['Ayo', 'Kata ajakan.'], lah: ['Isilah', 'Kalimat perintah halus dengan akhiran "-lah".'], harus: ['harus', 'Kata keharusan.'], peduli: ['peduli', 'Kata yang menyentuh perasaan pembaca.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Beri Buku Lamamu Rumah Baru', sumber: 'Teks dan data di dalamnya rekaan, disusun untuk CENDEKIA', isi: [
            'Coba tengok rak buku di kamarmu. Mungkin ada buku yang sudah lama tidak dibuka. Sampulnya berdebu dan halamannya mulai menguning. Sayang sekali jika buku itu hanya tersimpan.',
            'Di tempat lain, banyak anak menunggu bacaan. Taman baca di Desa Sukamaju memiliki tiga puluh buku. Padahal, pengunjungnya mencapai delapan puluh anak setiap pekan. Mereka membaca buku sama berulang kali. Sebagian anak bahkan harus menunggu giliran.',
            'Buku lamamu dapat mengubah keadaan itu. Satu buku dapat dibaca oleh puluhan anak. Cerita di dalamnya menumbuhkan mimpi dan pengetahuan baru. Kamu juga memperoleh ruang kosong di rak. Kamar menjadi lebih rapi dan nyaman.',
            'Menyumbangkan buku sebenarnya sangat mudah. Pilihlah buku yang masih layak dibaca. Pastikan halamannya lengkap dan tidak robek. Bersihkan sampulnya dengan kain kering. Tulislah pesan singkat di halaman pertama. Pesan itu akan menjadi hadiah kecil bagi pembacanya.',
            'Ayo, ikut Gerakan Seribu Buku bersama kami! Kotak sumbangan tersedia di ruang OSIS. Panitia menerima buku setiap hari sekolah. Buku pelajaran, cerita, dan komik sama-sama diterima. Pengumpulan ditutup pada akhir bulan ini. Setelah itu, kita akan mengantarkan buku bersama-sama.',
            'Jangan biarkan bukumu tertidur di rak. Bangunkan buku itu dengan memberinya pembaca baru. Mungkin bagimu buku itu hanya barang lama. Bagi mereka, buku itu adalah jendela dunia. Mari berbagi cerita dan membuka seribu jendela! Kebaikan kecilmu akan selalu mereka ingat.'] },
          b: { judul: 'Matikan Lampu, Nyalakan Kepedulian', sumber: 'Teks disusun untuk CENDEKIA', isi: [
            'Pernahkah kamu meninggalkan kamar dengan lampu menyala? Hal itu terlihat sepele dan sering terjadi. Namun, listrik yang terbuang tidak pernah kembali. Kebiasaan kecil ini perlu kita ubah bersama.',
            'Sebagian besar listrik kita berasal dari batu bara. Pembakaran batu bara menghasilkan gas rumah kaca. Gas itu membuat suhu bumi makin panas. Jadi, menghemat listrik berarti membantu menjaga bumi.',
            'Hemat listrik juga menguntungkan keluarga di rumah. Tagihan listrik setiap bulan akan berkurang. Uangnya dapat dipakai untuk kebutuhan lain. Peralatan elektronik pun menjadi lebih awet. Peralatan yang jarang menyala tidak cepat rusak.',
            'Caranya mudah dan dapat dilakukan siapa saja. Matikan lampu ketika keluar dari ruangan. Bukalah jendela pada pagi dan siang hari. Cahaya matahari cukup untuk menerangi kamar. Cabutlah pengisi daya setelah baterai penuh. Gunakan kipas angin seperlunya saja.',
            'Mungkin kamu merasa usahamu terlalu kecil. Satu lampu memang tidak mengubah dunia. Akan tetapi, bayangkan seluruh siswa melakukannya bersama. Ratusan rumah akan menghemat listrik setiap malam. Tetangga dan saudara mungkin akan ikut meniru. Perubahan besar selalu tersusun dari tindakan kecil.',
            'Yuk, mulai kebiasaan baik ini malam ini juga! Tempelkan catatan pengingat di dekat sakelar. Ajaklah adik dan kakakmu untuk saling mengingatkan. Jadilah contoh hemat energi di rumahmu. Bumi yang sejuk adalah hadiah bagi kita semua. Satu klik sederhana dapat memulai semuanya. Matikan lampumu dan nyalakan kepedulianmu!'] } },
        soal: [
          q('a', 'T3', 'pg', 'Di mana kotak sumbangan buku disediakan?', ['Di taman baca', 'Di ruang OSIS', 'Di ruang guru', 'Di balai desa'], [1], ['Taman baca adalah penerima buku sumbangan.', 'Tempat ini tertulis di paragraf 5.', 'Ruang guru tidak disebutkan dalam teks.', 'Balai desa tidak disebutkan dalam teks.'], 'Cari kata "kotak sumbangan" di paragraf 5.', 'contoh'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Panitia hanya menerima buku pelajaran.', 'Taman baca memiliki tiga puluh buku.', 'Penyumbang diminta menulis pesan singkat.'], [1, 0, 0], ['Tidak sesuai. Buku cerita dan komik juga diterima.', 'Sesuai. Jumlah ini tertulis di paragraf 2.', 'Sesuai. Pesan ditulis di halaman pertama buku.'], 'Cocokkan setiap pernyataan dengan paragraf 2, 4, dan 5.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi kerangka teks dengan menjodohkan setiap bagian dan isinya!', ['Buku itu jendela dunia bagi mereka', 'Buku lama hanya tersimpan di rak', 'Ayo ikut Gerakan Seribu Buku', 'Satu buku dibaca puluhan anak'], [1, 3, 2, 0], ['Paragraf 1 mengenalkan masalah buku yang tidak dibaca.', 'Paragraf 3 memberi alasan mengapa buku perlu disumbangkan.', 'Paragraf 5 berisi ajakan yang jelas.', 'Paragraf 6 menguatkan kembali ajakan tersebut.'], 'Tentukan dulu paragraf yang memuat kata "ayo".', 'struktur', { kiri: ['Pengenalan isu', 'Argumen', 'Pernyataan ajakan', 'Penegasan kembali'] }),
          q('a', 'I1', 'pg', 'Apa tujuan utama penulis dalam teks tersebut?', ['Mengajak siswa menyumbangkan buku', 'Mengajak siswa merapikan kamarnya', 'Menjelaskan cara merawat buku tua', 'Menceritakan sejarah taman baca'], [0], ['Semua alasan mengarah pada ajakan mengikuti Gerakan Seribu Buku.', 'Kamar yang rapi hanya manfaat tambahan.', 'Membersihkan buku hanya persiapan sebelum menyumbang.', 'Teks tidak menceritakan sejarah taman baca.'], 'Cari tindakan yang diinginkan penulis dari pembaca.', 'pengertian'),
          q('b', 'T1', 'isian', 'Apa nama sumber energi dalam teks yang pembakarannya menghasilkan gas rumah kaca?', null, ['batu bara', 'batubara'], ['Batu bara adalah bahan tambang yang dibakar untuk menghasilkan listrik. Penulisan bakunya dipisah, yaitu "batu bara".'], 'Cari asal listrik di paragraf 2.', 'contoh'),
          q('a', 'I2', 'pg', 'Mengapa penulis menyebutkan jumlah buku dan jumlah pengunjung taman baca?', ['Untuk memuji ramainya taman baca itu', 'Untuk membandingkan dua taman baca', 'Untuk menunjukkan bukunya masih kurang', 'Untuk membatasi jumlah pengunjungnya'], [2], ['Keramaian bukan inti masalah yang dibahas.', 'Teks hanya membahas satu taman baca.', 'Tiga puluh buku tidak cukup untuk delapan puluh anak.', 'Penulis ingin menambah buku, bukan mengurangi pengunjung.'], 'Bandingkan kedua angka di paragraf 2.', 'contoh'),
          q('a', 'I1', 'pgk', 'Manfaat menyumbangkan buku apa saja yang disebutkan penulis? Pilihlah semua jawaban yang benar!', ['Kamar menjadi lebih rapi.', 'Penyumbang mendapat buku baru.', 'Anak lain mendapat bacaan.', 'Penyumbang menerima piagam.'], [0, 2], ['Rak yang kosong membuat kamar lebih rapi.', 'Teks tidak menjanjikan buku pengganti.', 'Satu buku dapat dibaca oleh puluhan anak.', 'Teks tidak menyebutkan piagam.'], 'Baca kembali paragraf 3.', 'contoh'),
          q('b', 'I2', 'pg', 'Bagaimana penulis menanggapi orang yang merasa usahanya terlalu kecil?', ['Penulis menyalahkan orang yang masih ragu.', 'Penulis meminta pemerintah segera bertindak.', 'Penulis menyarankan pembelian lampu baru.', 'Penulis mengajak membayangkan usaha bersama.'], [3], ['Penulis memakai nada yang ramah dan tidak menyalahkan.', 'Pemerintah tidak disebutkan dalam teks.', 'Teks menyarankan mematikan lampu, bukan membeli lampu.', 'Penulis menggambarkan hasil jika seluruh siswa bertindak.'], 'Baca kalimat setelah "Akan tetapi" di paragraf 5.', 'contoh'),
          q('b', 'E1', 'pgk', 'Tindakan siswa apa saja yang sesuai dengan ajakan dalam teks? Pilihlah semua jawaban yang benar!', ['Rani membiarkan lampu kamar tetap menyala.', 'Doni membuka jendela saat belajar siang hari.', 'Tari mencabut pengisi daya setelah baterai penuh.', 'Bayu menyalakan kipas di kamar yang kosong.'], [1, 2], ['Tindakan ini justru membuang listrik.', 'Cahaya matahari menggantikan cahaya lampu.', 'Tindakan ini disarankan di paragraf 4.', 'Kipas di kamar kosong tidak dipakai seperlunya.'], 'Bandingkan setiap tindakan dengan saran di paragraf 4.', 'contoh'),
          q('b', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Kata "yuk" membuat ajakan terasa akrab.', 'Ajakan disampaikan tanpa memberi alasan.', 'Penulis memberi contoh tindakan yang jelas.'], [0, 1, 0], ['Tepat. "Yuk" adalah kata ajakan yang biasa dipakai dalam percakapan akrab.', 'Tidak tepat. Paragraf 2 dan 3 berisi alasan bagi bumi dan keluarga.', 'Tepat. Paragraf 4 berisi beberapa tindakan yang dapat langsung dilakukan.'], 'Cari bukti di dalam teks untuk setiap penilaian.', 'bahasa', TEPAT)] }]
  });
}

/* CENDEKIA: isi materi Teks Ulasan. Semua karya yang diulas rekaan. */
{
  const q = buatSoal, TEPAT = { kat: ['Tepat', 'Tidak tepat'] }, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'ula', judul: 'Teks Ulasan',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Teks Ulasan', blok: [
        { jenis: 'teks', isi: 'Sebelum menonton film, kamu mungkin bertanya kepada teman, "Bagus, tidak?" Jawaban "bagus" saja belum cukup. Kamu ingin tahu apa yang bagus dan apa yang kurang. Teks yang menjawabnya dengan alasan disebut **teks ulasan**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menemukan kelebihan dan kekurangan suatu karya,', 'mengenali bagian-bagian teks ulasan,', 'membedakan isi karya dari penilaian penulis,', 'membandingkan dua ulasan tentang karya yang sama.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu teks ulasan?', blok: [
        { jenis: 'teks', isi: 'Teks ulasan adalah teks yang berisi **penilaian** terhadap suatu karya, seperti buku, film, lagu, atau pertunjukan. Teks ini juga disebut **resensi**.\n\nPenilaian yang baik menyebutkan **kelebihan dan kekurangan** secara adil, disertai bukti dari karya tersebut.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Isi karya atau penilaian?', petunjuk: 'Pilih jawaban untuk setiap kalimat.', pilihan: ['Isi karya', 'Penilaian'], isi: [
          { t: 'Novel ini bercerita tentang anak penjaga mercusuar.', k: 0, b: 'Kalimat ini menyampaikan isi cerita tanpa menilai.' },
          { t: 'Alurnya cepat sehingga pembaca tidak bosan.', k: 1, b: 'Penulis menilai alur dan memberi alasannya.' },
          { t: 'Tokoh utamanya berusia tiga belas tahun.', k: 0, b: 'Usia tokoh adalah bagian dari isi cerita.' },
          { t: 'Gambar sampulnya kurang menarik.', k: 1, b: 'Kata "kurang menarik" menunjukkan penilaian.' }] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan sinopsis', isi: [
          { n: 'Teks ulasan', d: 'Berisi ringkasan singkat dan **penilaian** penulis.', c: 'Cerita penjaga mercusuar ini menyentuh, tetapi bagian akhirnya terburu-buru.' },
          { n: 'Sinopsis', d: 'Hanya berisi **ringkasan** isi karya.', c: 'Seorang anak menjaga mercusuar sendirian saat badai datang.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Bagian yang menyusun ulasan', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Orientasi', a: 'Pembuka', d: 'Mengenalkan karya: judul, pembuat, jenis, atau tahun terbit. Bagian ini juga disebut identitas karya.', c: 'Cahaya di Ujung Karang adalah novel karya Laras Wening.' },
          { p: 'bagian', n: 'Tafsiran', a: 'Ringkasan', d: 'Menyampaikan isi karya secara singkat dan hal yang membuatnya unik.', c: 'Novel ini mengisahkan Damar, anak penjaga mercusuar.' },
          { p: 'puncak', n: 'Evaluasi', a: 'Penilaian', d: 'Menilai kelebihan dan kekurangan karya beserta buktinya.', c: 'Tokohnya terasa nyata, tetapi dialognya terlalu panjang.' },
          { p: 'tutup', n: 'Rangkuman', a: 'Penutup', d: 'Berisi simpulan dan saran, misalnya untuk siapa karya itu cocok.', c: 'Novel ini cocok untuk pembaca yang menyukai laut.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun ulasannya', petunjuk: 'Ketuk paragraf sesuai urutan yang benar. Ketuk lagi untuk membatalkan.', acak: [2, 0, 3, 1], isi: [
          'Layang-Layang Terakhir adalah film pendek karya siswa SMP Cakrawala.',
          'Film itu mengisahkan dua sahabat yang bertengkar menjelang lomba layang-layang.',
          'Gambarnya indah, tetapi suaranya kadang kurang jelas.',
          'Meskipun ada kekurangan tersebut, film ini layak ditonton bersama teman.'],
          bahas: 'Ulasan dibuka dengan identitas karya, lalu isi cerita. Setelah itu muncul penilaian. Frasa "kekurangan tersebut" merujuk pada suara yang kurang jelas.', bantu: 'Kenalkan karyanya dulu. Frasa "kekurangan tersebut" harus muncul setelah kekurangannya disebutkan.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Ciri bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Kata penilaian', d: 'Kata sifat yang menunjukkan pendapat penulis: *menarik, menyentuh, membosankan*.', c: 'Ceritanya **menyentuh**.' },
          { n: 'Konjungsi pertentangan', d: 'Menghubungkan kelebihan dan kekurangan: *tetapi, namun, meskipun*.', c: 'Ceritanya bagus, **tetapi** terlalu pendek.' },
          { n: 'Istilah karya', d: 'Kata khusus untuk membahas karya: *alur, tokoh, latar, tema*.', c: '**Alurnya** maju dan mudah diikuti.' },
          { n: 'Kata rekomendasi', d: 'Kata untuk memberi saran kepada pembaca: *layak, cocok, sebaiknya*.', c: 'Buku ini **layak** dibaca.' },
          { n: 'Bukti dari karya', d: 'Contoh adegan atau kutipan yang mendukung penilaian.', c: 'Tokohnya berani, **misalnya saat menolong nelayan**.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Gambarnya indah,', z: 'warnanya terlalu gelap.', o: ['tetapi', 'karena', 'dan juga'], k: 0, b: '"Tetapi" mempertentangkan kelebihan dan kekurangan.' },
          { a: 'Rangkaian peristiwa dalam cerita disebut', z: '.', o: ['latar', 'tema', 'alur'], k: 2, b: 'Latar adalah tempat dan waktu, sedangkan tema adalah gagasan utama cerita.' },
          { a: 'Film ini', z: 'ditonton bersama keluarga.', o: ['terjadi', 'cocok', 'berjumlah'], k: 1, b: '"Cocok" memberi saran tentang penonton yang sesuai.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Cahaya di Ujung Karang', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Ulasan Novel Cahaya di Ujung Karang', sumber: 'Novel dan pengarangnya rekaan. Teks disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Orientasi', b: 'Paragraf ini mengenalkan judul, jenis karya, dan pengarangnya.', t: 'Cahaya di Ujung Karang adalah novel remaja karya Laras Wening. Tebalnya 140 halaman dan terbagi menjadi dua belas bab.' },
          { p: 'bagian', n: 'Tafsiran', b: 'Paragraf ini meringkas isi novel tanpa membocorkan akhir cerita.', t: 'Novel ini mengisahkan Damar, anak penjaga mercusuar. Suatu malam, ayahnya sakit saat badai datang. Damar harus menyalakan lampu mercusuar seorang diri. [[Latar|latar]] laut membuat ceritanya terasa segar.' },
          { p: 'puncak', n: 'Evaluasi', b: 'Paragraf ini menilai kelebihan dan kekurangan novel.', t: '[[Tokoh|tokoh]] Damar terasa nyata, [[misalnya|bukti]] ketika ia menangis karena takut. Bagian badai juga [[menegangkan|tegang]]. [[Namun|namun]], [[alur|alur]] di bab awal berjalan [[lambat|lambat]].' },
          { p: 'tutup', n: 'Rangkuman', b: 'Paragraf ini berisi simpulan dan saran bagi pembaca.', t: 'Secara keseluruhan, novel ini [[layak|layak]] dibaca. Ceritanya cocok untuk remaja yang menyukai kisah tentang keberanian.' }],
          catatan: { latar: ['Latar', 'Istilah karya. Artinya tempat, waktu, dan suasana cerita.'], tokoh: ['Tokoh', 'Istilah karya. Artinya pelaku dalam cerita.'], bukti: ['misalnya', 'Kata ini mengantar bukti dari karya, yaitu adegan yang mendukung penilaian.'], tegang: ['menegangkan', 'Kata penilaian yang menunjukkan kelebihan.'], namun: ['Namun', 'Konjungsi pertentangan. Mengantar kekurangan setelah kelebihan.'], alur: ['alur', 'Istilah karya. Artinya rangkaian peristiwa dalam cerita.'], lambat: ['lambat', 'Kata penilaian yang menunjukkan kekurangan.'], layak: ['layak', 'Kata rekomendasi.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Ulasan Film Pendek Sepeda Ayah', sumber: 'Film dan pembuatnya rekaan. Teks disusun untuk CENDEKIA', isi: [
            'Sepeda Ayah adalah film pendek karya Bagas Pradana. Film ini berdurasi dua puluh lima menit. Film tersebut diputar perdana pada festival film pelajar. Pemainnya adalah siswa dari tiga sekolah berbeda.',
            'Film ini mengisahkan Lintang, seorang siswa SMP. Ayahnya bekerja sebagai penjual koran keliling. Setiap pagi, ayah mengantarnya dengan sepeda tua. Lintang malu dan meminta turun sebelum gerbang sekolah. Suatu hari, ayahnya jatuh sakit. Lintang lalu mengantarkan koran dengan sepeda itu.',
            'Kekuatan utama film ini terletak pada ceritanya. Masalahnya sederhana dan dekat dengan kehidupan remaja. Perubahan sikap Lintang digambarkan secara perlahan. Penonton dapat memahami perasaannya tanpa banyak dialog. Adegan terbaik muncul saat Lintang mengayuh sepeda. Napasnya terengah, tetapi ia tetap tersenyum kepada pelanggan.',
            'Pengambilan gambar film ini juga patut dipuji. Cahaya pagi membuat jalan desa tampak hangat. Musik gitar mengiringi adegan tanpa terasa berlebihan.',
            'Sayangnya, film ini memiliki beberapa kekurangan. Suara dialog pada bagian awal kurang jelas. Tokoh teman Lintang juga kurang mendapat perhatian. Mereka muncul sebentar lalu menghilang dari cerita. Bagian akhirnya terasa sedikit terburu-buru.',
            'Meskipun demikian, Sepeda Ayah tetap layak ditonton. Film ini mengingatkan kita untuk menghargai orang tua. Pesannya disampaikan dengan halus dan tidak menggurui. Film ini cocok ditonton bersama keluarga. Siapkan tisu karena bagian akhirnya cukup mengharukan.'] },
          b: { judul: 'Dua Ulasan Novel Pasar Malam Terakhir', sumber: 'Novel dan pengulasnya rekaan. Teks disusun untuk CENDEKIA', isi: [
            'Ulasan 1, ditulis oleh Nadia',
            'Pasar Malam Terakhir adalah novel misteri untuk remaja. Tokoh utamanya bernama Seno, anak pemilik komidi putar. Ia menyelidiki hilangnya lampu hias pasar malam. Cerita ini membuat saya terus membalik halaman. Setiap bab ditutup dengan teka-teki baru. Pembaca diajak menebak pelakunya sejak awal.',
            'Pengarang juga pandai menggambarkan suasana. Saya seolah mencium aroma gulali dan jagung bakar. Suara musik komidi putar terasa sangat nyata. Tokoh Seno cerdik, tetapi ia tetap ceroboh. Sifat itu membuatnya terasa seperti teman sendiri. Akhir ceritanya mengejutkan dan masuk akal. Saya menyarankan novel ini untuk pencinta misteri.',
            'Ulasan 2, ditulis oleh Yoga',
            'Gambaran pasar malam dalam novel ini memang memikat. Lampu, suara, dan aromanya tersaji dengan rinci. Akan tetapi, saya kurang puas dengan misterinya. Petunjuk tentang pelaku terlalu mudah ditemukan. Saya sudah menebak pelakunya pada bab ketiga. Akibatnya, akhir cerita tidak lagi mengejutkan.',
            'Jumlah tokohnya juga terlalu banyak. Beberapa nama hanya muncul satu kali. Saya sering membuka halaman sebelumnya untuk mengingat mereka. Seno sendiri adalah tokoh yang menyenangkan. Ia berani mengakui kesalahan kepada sahabatnya. Bagian itu menjadi favorit saya dalam novel ini.',
            'Novel ini lebih cocok bagi pembaca pemula. Bahasanya ringan dan setiap babnya pendek. Pembaca misteri berpengalaman mungkin akan cepat bosan. Mereka memerlukan teka-teki yang lebih menantang.'] } },
        soal: [
          q('a', 'T3', 'pg', 'Berapa lama durasi film Sepeda Ayah?', ['Dua puluh menit', 'Dua puluh tiga menit', 'Dua puluh lima menit', 'Tiga puluh menit'], [2], ['Teks menyebut lima menit lebih lama daripada ini.', 'Angka tiga dalam teks menunjukkan jumlah sekolah.', 'Durasi ini tertulis di paragraf 1.', 'Teks menyebut lima menit lebih singkat daripada ini.'], 'Identitas film biasanya ada di paragraf pertama.', 'struktur'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Ayah Lintang bekerja sebagai penjual koran.', 'Pemain film berasal dari satu sekolah.', 'Musik gitar mengiringi adegan dalam film.'], [0, 1, 0], ['Sesuai. Pernyataan ini tertulis di paragraf 2.', 'Tidak sesuai. Pemainnya berasal dari tiga sekolah.', 'Sesuai. Pernyataan ini tertulis di paragraf 4.'], 'Cocokkan setiap pernyataan dengan paragraf 1, 2, dan 4.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi kerangka ulasan dengan menjodohkan setiap bagian dan isinya!', ['Kisah Lintang dan sepeda ayahnya', 'Film ini layak ditonton keluarga', 'Judul, pembuat, dan durasi film', 'Cerita kuat, suara kurang jelas'], [2, 0, 3, 1], ['Orientasi mengenalkan identitas film.', 'Tafsiran meringkas isi cerita.', 'Evaluasi memuat kelebihan dan kekurangan.', 'Rangkuman memuat simpulan dan saran.'], 'Ingat isi empat bagian ulasan pada langkah Struktur.', 'struktur', { kiri: ['Orientasi', 'Tafsiran', 'Evaluasi', 'Rangkuman'] }),
          q('a', 'I1', 'pg', 'Bagaimana penilaian penulis secara keseluruhan terhadap film tersebut?', ['Baik karena tidak memiliki kekurangan', 'Baik walaupun memiliki kekurangan', 'Buruk karena ceritanya sulit dipahami', 'Buruk walaupun gambarnya terlihat indah'], [1], ['Penulis menyebut beberapa kekurangan di paragraf 5.', 'Penulis menyebut film ini tetap layak ditonton meskipun ada kekurangan.', 'Penulis justru memuji cerita yang sederhana.', 'Penulis menyarankan film ini untuk ditonton.'], 'Gabungkan paragraf 5 dan paragraf 6.', 'pengertian'),
          q('a', 'T1', 'isian', 'Apa istilah lain untuk teks ulasan?', null, ['resensi'], ['Sinopsis hanya berisi ringkasan, sedangkan resensi berisi ringkasan dan penilaian.'], 'Baca kembali pengertian teks ulasan.', 'pengertian'),
          q('a', 'I2', 'pg', 'Mengapa Lintang akhirnya memakai sepeda ayahnya?', ['Ia ingin mengikuti festival film.', 'Ia ingin berangkat bersama teman.', 'Ia dihukum karena datang terlambat.', 'Ia menggantikan ayahnya yang sakit.'], [3], ['Festival adalah tempat film diputar, bukan bagian cerita.', 'Teks tidak menyebut Lintang berangkat bersama teman.', 'Teks tidak menceritakan hukuman.', 'Ayahnya jatuh sakit, lalu Lintang mengantarkan koran.'], 'Hubungkan dua kalimat terakhir di paragraf 2.', 'contoh'),
          q('b', 'I1', 'pgk', 'Hal apa saja yang sama-sama dipuji oleh Nadia dan Yoga? Pilihlah semua jawaban yang benar!', ['Suasana pasar malam', 'Tokoh bernama Seno', 'Teka-teki di setiap bab', 'Akhir yang mengejutkan'], [0, 1], ['Keduanya memuji gambaran suara dan aroma pasar malam.', 'Nadia menganggap Seno seperti teman, dan Yoga menyebutnya menyenangkan.', 'Hanya Nadia yang memuji teka-tekinya.', 'Yoga sudah menebak pelakunya, jadi akhirnya tidak mengejutkan baginya.'], 'Tandai pujian Nadia, lalu cari pujian yang sama dalam ulasan Yoga.', 'contoh'),
          q('b', 'I2', 'pg', 'Mengapa Yoga merasa akhir cerita tidak mengejutkan?', ['Ia sudah menebak pelakunya sejak bab ketiga.', 'Ia sudah membaca ulasan yang ditulis Nadia.', 'Ia tidak menyukai cerita tentang pasar malam.', 'Ia lupa nama semua tokoh dalam novel itu.'], [0], ['Kata "akibatnya" menghubungkan tebakan itu dengan akhir cerita.', 'Teks tidak menyebut Yoga membaca ulasan Nadia.', 'Yoga justru menganggap gambaran pasar malam memikat.', 'Yoga hanya sulit mengingat beberapa tokoh yang muncul sekali.'], 'Cari kata "Akibatnya" dalam ulasan Yoga.', 'bahasa'),
          q('b', 'E2', 'pgk', 'Penilaian apa saja yang tepat tentang kedua ulasan tersebut? Pilihlah semua jawaban yang benar!', ['Kedua ulasan memberi saran pembaca yang cocok.', 'Kedua ulasan menyebut jumlah halaman novel.', 'Ulasan Yoga memuat kelebihan dan kekurangan.', 'Ulasan Nadia menganggap tokohnya terlalu banyak.'], [0, 2], ['Nadia menyarankan pencinta misteri, sedangkan Yoga menyarankan pembaca pemula.', 'Jumlah halaman tidak disebutkan dalam kedua ulasan.', 'Yoga memuji suasana dan Seno, tetapi mengkritik misterinya.', 'Pendapat ini berasal dari Yoga, bukan Nadia.'], 'Bandingkan bagian penutup dan penilaian kedua ulasan.', 'struktur'),
          q('b', 'E2', 'kategori', 'Tentukan apakah setiap penilaian berikut didukung bukti yang jelas dalam ulasannya!', ['Petunjuk pelakunya terlalu mudah, menurut Yoga.', 'Suasananya terasa nyata, menurut Nadia.', 'Pembaca berpengalaman menyukai novel ini, menurut Yoga.'], [0, 0, 1], ['Didukung. Yoga menebak pelakunya pada bab ketiga.', 'Didukung. Nadia menyebut aroma gulali dan suara musik.', 'Tidak didukung. Yoga justru menduga mereka akan cepat bosan.'], 'Cari contoh yang menyertai setiap penilaian.', 'bahasa', { kat: ['Didukung', 'Tidak didukung'] })] }]
  });
}

/* CENDEKIA: isi materi Cerita Pendek. */
{
  const q = buatSoal, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'cer', judul: 'Cerita Pendek',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Cerita Pendek', blok: [
        { jenis: 'teks', isi: 'Ketukan ketiga terdengar, dan Nenek belum juga menoleh. Siapa yang mengetuk? Mengapa Nenek diam saja? Dalam beberapa halaman saja, sebuah **cerita pendek** dapat membuatmu penasaran, tegang, lalu terharu.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['mengenali tokoh, latar, alur, dan tema cerita pendek,', 'menyimpulkan watak tokoh dari petunjuk dalam cerita,', 'menjelaskan makna bahasa kias,', 'menghubungkan pesan cerita dengan kehidupanmu.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu cerita pendek?', blok: [
        { jenis: 'teks', isi: 'Cerita pendek, atau **cerpen**, adalah cerita rekaan yang ringkas dan biasanya **selesai dibaca dalam sekali duduk**. Cerpen berpusat pada satu masalah dan sedikit tokoh.\n\nCerpen dibangun oleh unsur-unsur di dalamnya, seperti **tema, tokoh, latar, alur, sudut pandang,** dan **amanat**.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Latar tempat atau latar waktu?', petunjuk: 'Pilih latar yang ditunjukkan oleh setiap kalimat.', pilihan: ['Tempat', 'Waktu'], isi: [
          { t: 'Azan subuh belum terdengar ketika Ibu bangun.', k: 1, b: 'Azan subuh menandai waktu dini hari.' },
          { t: 'Perahu-perahu bersandar di sepanjang dermaga.', k: 0, b: 'Dermaga menunjukkan tempat di tepi laut.' },
          { t: 'Bangku kayu dan papan tulis itu masih sama.', k: 0, b: 'Bangku dan papan tulis menunjukkan ruang kelas.' },
          { t: 'Matahari hampir tenggelam saat ia tiba.', k: 1, b: 'Matahari yang hampir tenggelam menandai sore hari.' }] },
        { jenis: 'banding', judul: 'Cerpen dan novel', isi: [
          { n: 'Cerpen', d: 'Ceritanya **ringkas**, tokohnya sedikit, dan masalahnya satu.', c: 'Kisah satu malam ketika Nenek menunggu ketukan pintu.' },
          { n: 'Novel', d: 'Ceritanya **panjang**, tokohnya banyak, dan masalahnya bercabang.', c: 'Kisah hidup Nenek dari masa kecil sampai tua.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Tahap alur dalam cerpen', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap tahap untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Pengenalan', a: 'Awal', d: 'Mengenalkan tokoh, latar, dan keadaan awal.', c: 'Raka menginap di rumah Nenek selama liburan.' },
          { p: 'bagian', n: 'Pemunculan masalah', a: 'Masalah', d: 'Sesuatu mengganggu keadaan awal, lalu masalah berkembang.', c: 'Setiap malam, terdengar ketukan di pintu belakang.' },
          { p: 'puncak', n: 'Klimaks', a: 'Puncak', d: 'Bagian paling menegangkan. Tokoh harus menghadapi masalahnya.', c: 'Raka memberanikan diri membuka pintu itu.' },
          { p: 'tutup', n: 'Penyelesaian', a: 'Akhir', d: 'Masalah terjawab. Akhir cerita bisa bahagia, sedih, atau menggantung.', c: 'Ternyata seekor kucing tua datang meminta makan.' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun alurnya', petunjuk: 'Ketuk peristiwa sesuai urutan cerita. Ketuk lagi untuk membatalkan.', acak: [3, 0, 2, 1], isi: [
          'Tio dipilih menjadi pembaca puisi pada acara perpisahan.',
          'Sehari sebelum acara itu, suaranya tiba-tiba serak.',
          'Di atas panggung, suaranya hilang dan penonton terdiam.',
          'Teman-teman Tio berdiri, lalu melanjutkan puisinya bersama-sama.'],
          bahas: 'Cerita dimulai dengan keadaan awal, lalu muncul masalah. Puncaknya terjadi di panggung, dan bantuan teman menjadi penyelesaian.', bantu: 'Cari peristiwa yang terjadi sebelum acara. Lalu temukan saat yang paling menegangkan.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Unsur dan bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Tema', d: 'Gagasan pokok yang mendasari cerita, misalnya persahabatan atau kejujuran.', c: 'Cerita tentang teman yang saling membantu bertema **persahabatan**.' },
          { n: 'Penokohan', d: 'Cara pengarang menunjukkan watak tokoh lewat tindakan, ucapan, atau pikirannya.', c: 'Ia membagi bekalnya. Tindakan ini menunjukkan watak **peduli**.' },
          { n: 'Sudut pandang', d: 'Posisi pencerita. *Aku* untuk orang pertama, *ia* atau nama tokoh untuk orang ketiga.', c: '**Aku** menutup pintu perlahan.' },
          { n: 'Amanat', d: 'Pesan yang ingin disampaikan pengarang. Sering tidak ditulis langsung.', c: 'Jangan menilai orang dari penampilannya.' },
          { n: 'Majas', d: 'Bahasa kias yang memperindah cerita, seperti personifikasi dan perumpamaan.', c: 'Angin **mengetuk** jendela kamarku.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: 'Pesan yang ingin disampaikan pengarang disebut', z: '.', o: ['alur', 'amanat', 'latar'], k: 1, b: 'Alur adalah rangkaian peristiwa, sedangkan latar adalah tempat, waktu, dan suasana.' },
          { a: 'Kalimat "Aku menahan napas" memakai sudut pandang orang', z: '.', o: ['pertama', 'kedua', 'ketiga'], k: 0, b: 'Kata "aku" menandai sudut pandang orang pertama.' },
          { a: 'Kalimat "Malam memeluk desa itu" memakai majas', z: '.', o: ['perumpamaan', 'pengulangan', 'personifikasi'], k: 2, b: 'Malam digambarkan dapat memeluk seperti manusia.' }] }] },
      { id: 'contoh', nama: 'Contoh teks', judul: 'Bedah teks: Ketukan Ketiga', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Ketukan Ketiga', sumber: 'Cerita disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Pengenalan', b: 'Paragraf ini mengenalkan tokoh, tempat, dan suasana.', t: '[[Aku|aku]] menginap di rumah Nenek pada [[malam pertama liburan|waktu]]. Rumah kayu itu sepi. Hanya jam dinding yang [[berbisik|bisik]] di ruang tengah.' },
          { p: 'bagian', n: 'Pemunculan masalah', b: 'Ketukan di pintu menjadi masalah yang membuat pembaca penasaran.', t: 'Tepat pukul sembilan, terdengar ketukan dari [[pintu dapur|tempat]]. Sekali. Dua kali. Nenek tetap menyulam seperti tidak mendengar apa pun. Ketukan ketiga terdengar, dan Nenek belum juga menoleh.' },
          { p: 'puncak', n: 'Klimaks', b: 'Inilah saat paling menegangkan karena tokoh harus menghadapi rasa takutnya.', t: '[[Tanganku gemetar|takut]] saat meraih gagang pintu. Aku menarik napas, lalu membukanya. Di luar berdiri seorang anak kecil dengan mangkuk kosong di tangannya.' },
          { p: 'tutup', n: 'Penyelesaian', b: 'Paragraf ini menjawab rasa penasaran pembaca dan menunjukkan watak Nenek.', t: '"Itu Ujang. Nenek memang [[menunggu ketukan ketiga|nenek]]," kata Nenek sambil tersenyum. "Itu tandanya ia belum makan." Nenek mengisi mangkuk itu sampai penuh. Malam itu, rumah Nenek terasa [[lebih hangat|hangat]] daripada selimutku.' }],
          catatan: { aku: ['Aku', 'Penanda sudut pandang orang pertama.'], waktu: ['malam pertama liburan', 'Latar waktu.'], bisik: ['berbisik', 'Personifikasi. Jam digambarkan dapat berbisik seperti manusia.'], tempat: ['pintu dapur', 'Latar tempat.'], takut: ['Tanganku gemetar', 'Petunjuk perasaan. Pengarang menunjukkan rasa takut tanpa menyebut kata "takut".'], nenek: ['menunggu ketukan ketiga', 'Penokohan lewat dialog. Ucapan ini menunjukkan bahwa Nenek peduli dan memahami tanda dari Ujang.'], hangat: ['lebih hangat', 'Bahasa kias. Kehangatan di sini berarti kasih sayang.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Payung Merah Pak Sabar', sumber: 'Cerita disusun untuk CENDEKIA', isi: [
            'Hujan turun tepat ketika bel pulang berbunyi. Aku berdiri di teras sekolah tanpa payung. Di seberang jalan, Pak Sabar menutup gerobak buburnya. Ia selalu diam dan jarang tersenyum. Teman-temanku sering menjulukinya Pak Cemberut.',
            'Langit makin gelap dan jalan mulai tergenang. Satu per satu temanku dijemput orang tuanya. Aku melirik jam tangan dengan gelisah. Ibu pasti sudah menunggu obat di dalam tasku. Sejak kemarin, demam Ibu belum juga turun.',
            'Tiba-tiba, sebuah payung merah terulur di depanku. "Pakailah," kata Pak Sabar dengan suara pelan. Aku ragu dan menatap bajunya yang basah. "Bapak pulang pakai apa?" tanyaku. Ia hanya menunjuk karung plastik di atas gerobak. Mulutku terkunci dan aku lupa berterima kasih.',
            'Aku berlari menembus hujan sampai ke rumah. Ibu meminum obatnya dan tertidur dengan tenang. Sambil mengeringkan payung, aku menemukan tulisan kecil. "Milik Sekar" tertulis pada gagangnya. "Itu nama putri Pak Sabar," kata Ibu esok paginya. "Sekarang ia bekerja jauh di seberang lautan."',
            'Pagi itu, aku berangkat lebih awal. Payung merah kubawa bersama sekotak kue buatan Ibu. "Terima kasih, Pak," kataku di depan gerobaknya. Pak Sabar mengusap gagang payung itu perlahan. Lalu, senyumnya terbit seperti matahari setelah hujan. Sejak hari itu, tidak ada lagi Pak Cemberut. Setiap pagi, aku menyapanya sebelum masuk gerbang.'] },
          b: { judul: 'Nada yang Tertinggal', sumber: 'Cerita disusun untuk CENDEKIA', isi: [
            'Piano tua itu sudah lama membisu. Debu tebal menyelimuti tutsnya di sudut ruang tamu. Sejak Kakek tiada, Gilang tidak pernah menyentuhnya. Baginya, setiap nada adalah pintu menuju kesedihan.',
            'Suatu sore, adiknya duduk di depan piano. Jari kecil Alya menekan tuts secara sembarangan. "Berhenti!" bentak Gilang dari ambang pintu. Alya terkejut dan matanya berkaca-kaca. "Aku hanya ingin mendengar lagu Kakek," bisiknya. Gilang terdiam dan dadanya terasa sesak.',
            'Malamnya, Gilang tidak dapat memejamkan mata. Ia turun dan membuka tutup piano perlahan. Selembar kertas kuning terselip di antara buku lagu. Tulisan tangan Kakek memenuhi seluruh kertas itu. Judulnya adalah "Untuk Dua Cucuku". Lagu itu ternyata belum selesai ditulis. Empat baris terakhirnya masih kosong tanpa nada.',
            'Air mata Gilang jatuh di atas kertas. Ia mulai memainkan nada pertama dengan ragu. Nada itu mengalir seperti sungai yang lama tertahan. Alya muncul di tangga dengan selimut di bahunya. Tanpa berkata apa-apa, ia duduk di samping Gilang. Akhirnya, mereka sampai pada baris yang masih kosong.',
            '"Lagunya habis," kata Alya dengan kecewa. Gilang mengambil pensil dan menggeser kertas ke tengah. "Kakek sengaja menyisakannya untuk kita," jawabnya. Malam itu, ruang tamu tidak lagi terasa sepi. Dua anak kecil menulis nada demi nada. Di luar, bulan ikut mendengarkan dari balik awan.'] } },
        soal: [
          q('a', 'T2', 'pg', 'Bagian mana yang menunjukkan latar tempat di sekolah?', ['Sebuah payung merah terulur di depanku.', 'Aku berdiri di teras sekolah tanpa payung.', 'Ibu meminum obatnya dan tertidur dengan tenang.', 'Langit makin gelap dan jalan mulai tergenang.'], [1], ['Kalimat ini menyebut benda, bukan tempat.', 'Frasa "di teras sekolah" menyebut tempat dengan jelas.', 'Kalimat ini terjadi di rumah tokoh Aku.', 'Kalimat ini menggambarkan cuaca dan jalan.'], 'Cari keterangan yang diawali kata "di".', 'pengertian'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan cerita!', ['Tokoh Aku membawa obat untuk ibunya.', 'Payung merah itu milik ibu tokoh Aku.', 'Pak Sabar berjualan bubur di depan sekolah.'], [0, 1, 0], ['Sesuai. Pernyataan ini tertulis di paragraf 2.', 'Tidak sesuai. Pada gagang payung tertulis nama Sekar, putri Pak Sabar.', 'Sesuai. Gerobak buburnya berada di seberang jalan.'], 'Cocokkan setiap pernyataan dengan paragraf 1, 2, dan 4.', 'contoh', SESUAI),
          q('a', 'T4', 'jodoh', 'Lengkapi bagan alur dengan menjodohkan setiap tahap dan peristiwanya!', ['Tokoh Aku mengembalikan payung', 'Tokoh Aku tertahan saat Ibu perlu obat', 'Pak Sabar mengulurkan payung', 'Hujan turun saat bel pulang berbunyi'], [3, 1, 2, 0], ['Cerita dibuka dengan hujan pada waktu pulang sekolah.', 'Masalahnya adalah tokoh Aku harus pulang, tetapi hujan makin deras.', 'Uluran payung menjadi titik balik cerita.', 'Cerita berakhir ketika payung dikembalikan dan keduanya menjadi akrab.'], 'Urutkan peristiwa dari paragraf 1 sampai paragraf 5.', 'struktur', { kiri: ['Pengenalan', 'Pemunculan masalah', 'Klimaks', 'Penyelesaian'] }),
          q('a', 'I4', 'pg', 'Apa makna kalimat "senyumnya terbit seperti matahari setelah hujan"?', ['Pak Sabar tersenyum karena hujan reda.', 'Pak Sabar tersenyum pada siang yang terik.', 'Senyum Pak Sabar membuat udara memanas.', 'Senyum Pak Sabar membawa rasa hangat.'], [3], ['Hujan turun pada hari sebelumnya, dan senyumnya bukan karena cuaca.', 'Peristiwa ini terjadi pada pagi hari.', 'Kalimat ini kiasan, jadi suhu udara tidak benar-benar berubah.', 'Matahari setelah hujan melambangkan kehangatan setelah suasana muram.'], 'Pikirkan perasaan yang muncul saat matahari terlihat setelah hujan.', 'bahasa'),
          q('b', 'T1', 'isian', 'Apa istilah untuk pesan yang ingin disampaikan pengarang melalui cerita?', null, ['amanat'], ['Tema adalah gagasan pokok cerita, sedangkan amanat adalah pesannya.'], 'Ingat kartu istilah pada langkah Bahasa.', 'bahasa'),
          q('a', 'I1', 'pg', 'Bagaimana watak Pak Sabar yang sebenarnya?', ['Pemarah dan mudah tersinggung', 'Penakut dan suka mengeluh', 'Peduli dan rela berkorban', 'Periang dan suka bercanda'], [2], ['Pak Sabar berbicara dengan suara pelan dan tidak marah.', 'Pak Sabar tidak mengeluh walaupun bajunya basah.', 'Ia memberikan payungnya dan memilih memakai karung plastik.', 'Pak Sabar digambarkan pendiam dan jarang tersenyum.'], 'Nilai watak dari tindakannya, bukan dari julukannya.', 'bahasa'),
          q('b', 'I4', 'pgk', 'Kalimat apa saja yang memakai bahasa kias? Pilihlah semua jawaban yang benar!', ['Bulan ikut mendengarkan dari balik awan.', 'Selembar kertas terselip di antara buku lagu.', 'Alya muncul di tangga dengan selimut.', 'Piano tua itu sudah lama membisu.'], [0, 3], ['Bulan digambarkan dapat mendengarkan seperti manusia.', 'Kalimat ini bermakna sebenarnya.', 'Kalimat ini menceritakan peristiwa yang benar-benar terjadi.', 'Piano digambarkan membisu seperti manusia, artinya tidak dimainkan.'], 'Cari benda yang melakukan tindakan manusia.', 'bahasa'),
          q('b', 'I2', 'pg', 'Mengapa Gilang membentak adiknya?', ['Suara piano mengingatkannya pada kesedihan.', 'Suara piano mengganggu tidur siangnya.', 'Adiknya merusak kertas lagu milik Kakek.', 'Adiknya meminjam piano tanpa membersihkannya.'], [0], ['Paragraf 1 menyebut setiap nada sebagai pintu menuju kesedihan.', 'Gilang berdiri di ambang pintu dan tidak disebut sedang tidur.', 'Kertas lagu baru ditemukan pada malam harinya.', 'Debu memang disebut, tetapi bukan itu alasan Gilang marah.'], 'Hubungkan paragraf 1 dengan bentakan Gilang di paragraf 2.', 'contoh'),
          q('b', 'E3', 'pgk', 'Bagian apa saja yang dapat membuat pembaca terharu? Pilihlah semua jawaban yang benar!', ['Debu tebal menempel di tuts piano.', 'Kakek menulis lagu untuk dua cucunya.', 'Gilang turun ke ruang tamu malam itu.', 'Kakak beradik itu melanjutkan lagu Kakek.'], [1, 3], ['Bagian ini hanya menggambarkan keadaan piano.', 'Lagu itu menunjukkan kasih sayang Kakek kepada mereka.', 'Bagian ini hanya menunjukkan perpindahan tempat.', 'Mereka kembali akrab dan meneruskan peninggalan Kakek.'], 'Cari peristiwa yang menunjukkan kasih sayang.', 'pengertian'),
          q('b', 'E1', 'kategori', 'Tentukan apakah setiap sikap berikut relevan dengan pesan cerita!', ['Merawat kenangan bersama anggota keluarga', 'Menyimpan kesedihan tanpa bercerita', 'Memperbaiki hubungan setelah bertengkar'], [0, 1, 0], ['Relevan. Gilang dan Alya merawat kenangan melalui lagu Kakek.', 'Tidak relevan. Cerita justru menunjukkan bahwa kesedihan lebih ringan jika dibagi.', 'Relevan. Gilang dan Alya kembali akrab setelah bentakan itu.'], 'Tentukan perubahan yang dialami Gilang dari awal sampai akhir.', 'contoh', { kat: ['Relevan', 'Tidak relevan'] })] }]
  });
}

/* CENDEKIA: isi materi Puisi. Larik dipisah dengan baris baru, bait dengan paragraf baru. */
{
  const q = buatSoal, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] };
  MATERI.push({
    id: 'pui', judul: 'Puisi',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Puisi', blok: [
        { jenis: 'teks', isi: '"Hujan menulis namamu di kaca jendela." Hujan tentu tidak bisa menulis. Namun, kalimat itu membuatmu membayangkan seseorang yang sedang rindu. Dengan sedikit kata, **puisi** dapat menyampaikan perasaan yang dalam.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['mengenali bait, larik, dan rima,', 'menemukan citraan yang melibatkan pancaindra,', 'menjelaskan makna bahasa kias,', 'menyimpulkan suasana dan pesan puisi.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu puisi?', blok: [
        { jenis: 'teks', isi: 'Puisi adalah karya sastra yang menyampaikan **perasaan dan gagasan** dengan kata-kata pilihan. Kata-katanya padat, berirama, dan sering bermakna kias.\n\nKarena padat, puisi perlu dibaca **lebih dari sekali**. Bacaan pertama untuk merasakan, bacaan berikutnya untuk memahami.' },
        { jenis: 'sortir', id: 'fakta', judul: 'Makna sebenarnya atau kias?', petunjuk: 'Pilih jawaban untuk setiap kalimat.', pilihan: ['Sebenarnya', 'Kias'], isi: [
          { t: 'Ombak memeluk kaki pantai.', k: 1, b: 'Ombak tidak dapat memeluk. Ombak digambarkan seperti manusia.' },
          { t: 'Ombak membasahi pasir pantai.', k: 0, b: 'Ombak memang membasahi pasir.' },
          { t: 'Ibu adalah pelita di rumah kami.', k: 1, b: 'Ibu disamakan dengan pelita karena memberi terang, yaitu tuntunan.' },
          { t: 'Ibu menyalakan pelita di rumah kami.', k: 0, b: 'Pelita di sini benar-benar lampu.' }] },
        { jenis: 'banding', judul: 'Puisi rakyat dan puisi bebas', isi: [
          { n: 'Puisi rakyat', d: 'Memiliki **aturan** jumlah larik dan rima. Contohnya pantun, syair, dan gurindam.', c: 'Pantun terdiri atas empat larik dan berima a-b-a-b.' },
          { n: 'Puisi bebas', d: '**Tidak terikat** jumlah larik atau rima. Penyair bebas menentukan bentuknya.', c: 'Satu bait bisa berisi dua larik, lima larik, atau satu kata saja.' }] }] },
      { id: 'struktur', nama: 'Struktur', judul: 'Bagian yang membangun puisi', blok: [
        { jenis: 'bagan', id: 'bagan', petunjuk: 'Ketuk setiap bagian untuk melihat isi dan contohnya.', isi: [
          { p: 'umum', n: 'Judul', a: 'Pintu', d: 'Memberi petunjuk awal tentang isi atau suasana puisi.', c: 'Jendela Hujan' },
          { p: 'bagian', n: 'Larik', a: 'Baris', d: 'Satu baris dalam puisi. Satu larik tidak selalu berupa satu kalimat utuh.', c: 'Hujan menulis namamu' },
          { p: 'puncak', n: 'Bait', a: 'Kelompok', d: 'Kumpulan larik yang membentuk satu kesatuan, mirip paragraf dalam karangan.', c: 'Hujan menulis namamu / di kaca jendela' },
          { p: 'tutup', n: 'Rima', a: 'Bunyi', d: 'Persamaan bunyi, biasanya di akhir larik. Rima membuat puisi terdengar indah.', c: 'malam dan kelam, lama dan nama' }] },
        { jenis: 'susun', id: 'susun', judul: 'Susun puisinya', petunjuk: 'Puisi ini mengikuti perjalanan satu hari. Ketuk larik sesuai urutan waktunya.', acak: [2, 0, 3, 1], isi: [
          'Fajar membuka mata di ujung desa',
          'Siang membakar punggung para petani',
          'Senja memanggil mereka pulang',
          'Malam menyelimuti ladang yang lelah'],
          bahas: 'Penanda waktunya adalah fajar, siang, senja, dan malam. Urutan waktu membantu pembaca mengikuti isi puisi.', bantu: 'Temukan kata yang menunjukkan waktu dalam setiap larik.' }] },
      { id: 'bahasa', nama: 'Bahasa', judul: 'Unsur bahasa yang perlu kamu kenali', blok: [
        { jenis: 'kartu', id: 'kartu', petunjuk: 'Coba tebak dulu artinya, lalu ketuk kartu untuk memeriksa.', isi: [
          { n: 'Diksi', d: 'Pilihan kata penyair. Setiap kata dipilih karena makna, bunyi, atau suasananya.', c: 'Penyair memilih **senja**, bukan *sore*, agar terasa lebih syahdu.' },
          { n: 'Citraan', d: 'Kata yang membuat pembaca seolah melihat, mendengar, atau merasakan sesuatu.', c: '**Gemericik** air di sela batu.' },
          { n: 'Personifikasi', d: 'Majas yang membuat benda bertindak seperti manusia.', c: 'Angin **bernyanyi** di pucuk bambu.' },
          { n: 'Metafora', d: 'Majas yang menyamakan dua hal secara langsung, tanpa kata *seperti*.', c: 'Buku **adalah jendela** dunia.' },
          { n: 'Suasana', d: 'Perasaan yang muncul saat membaca puisi, misalnya haru, tenang, atau sepi.', c: 'Kursi kosong dan lampu redup memunculkan suasana **sepi**.' }] },
        { jenis: 'lengkapi', id: 'lengkapi', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih kata yang paling tepat.', isi: [
          { a: '"Daun-daun menari di halaman" memakai majas', z: '.', o: ['metafora', 'personifikasi', 'perumpamaan'], k: 1, b: 'Daun digambarkan menari seperti manusia.' },
          { a: '"Harum melati di beranda" memakai citraan', z: '.', o: ['penciuman', 'pendengaran', 'perabaan'], k: 0, b: 'Kata "harum" ditangkap oleh indra penciuman.' },
          { a: 'Kumpulan larik dalam puisi disebut', z: '.', o: ['rima', 'diksi', 'bait'], k: 2, b: 'Rima adalah persamaan bunyi, sedangkan diksi adalah pilihan kata.' }] }] },
      { id: 'contoh', nama: 'Contoh puisi', judul: 'Bedah puisi: Jendela Hujan', blok: [
        { jenis: 'bacaan', id: 'bacaan', judul: 'Jendela Hujan', sumber: 'Puisi disusun untuk CENDEKIA.', isi: [
          { p: 'umum', n: 'Bait 1: mengenalkan suasana', b: 'Bait ini membuka puisi dengan hujan dan seseorang yang dirindukan.', t: '[[Hujan menulis namamu|tulis]]\ndi kaca jendela\nlalu menghapusnya pelan-pelan' },
          { p: 'bagian', n: 'Bait 2: mengingat kenangan', b: 'Bait ini memuat benda-benda yang mengingatkan penyair pada seseorang.', t: '[[Kursi rotanmu masih di sana|kursi]]\n[[teh melati mengepul sendiri|teh]]\nmenunggu cerita yang [[belum selesai|selesai]]' },
          { p: 'puncak', n: 'Bait 3: perasaan paling kuat', b: 'Rindu yang sejak awal disiratkan akhirnya disebut dengan jelas.', t: '[[Rindu adalah payung bocor|payung]]\nyang tetap kubawa\nmeski aku tahu akan basah' },
          { p: 'tutup', n: 'Bait 4: menerima', b: 'Bait penutup menunjukkan perasaan yang lebih tenang.', t: 'Saat hujan [[berpamitan|pamit]]\nkutemukan setitik terang\n[[di bekas namamu|bekas]]' }],
          catatan: { tulis: ['Hujan menulis namamu', 'Personifikasi. Titik hujan di kaca seolah-olah menulis.'], kursi: ['Kursi rotanmu masih di sana', 'Citraan penglihatan. Kursi kosong menunjukkan bahwa seseorang sudah pergi.'], teh: ['teh melati mengepul sendiri', 'Citraan penglihatan dan penciuman. Kata "sendiri" memperkuat suasana sepi.'], selesai: ['belum selesai', 'Pilihan kata yang menunjukkan bahwa perpisahan datang sebelum waktunya.'], payung: ['Rindu adalah payung bocor', 'Metafora. Rindu disamakan dengan payung bocor: tetap dibawa walaupun menyakitkan.'], pamit: ['berpamitan', 'Personifikasi. Hujan digambarkan pergi seperti tamu.'], bekas: ['di bekas namamu', 'Penutup yang menghubungkan kembali bait terakhir dengan bait pertama.'] } }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 10 soal', latihan: true, versi: 1,
        stimulus: {
          a: { judul: 'Tangan Ibu', sumber: 'Puisi disusun untuk CENDEKIA', isi: [
            'Sebelum ayam membuka pagi\ntangan Ibu sudah bernyanyi\ndi antara wajan dan api\nmenanak doa untuk kami',
            'Tangan itu peta yang tua\ngarisnya jalan berliku\nsetiap kerut menyimpan cerita\ntentang musim yang ia lalu',
            'Pernah kulihat ia gemetar\nmenghitung uang di bawah lampu\nnamun esok ia tetap mekar\nmengusap keningku satu-satu',
            'Kini tanganku lebih besar\ndari tangan yang dulu menuntunku\ntetapi saat dunia bergetar\nkucari lagi hangat jemarimu',
            'Ibu, istirahatlah sejenak\nbiar kugantikan menjaga api\nakan kutanak nasi dan sajak\nuntukmu, sebelum ayam membuka pagi'] },
          b: { judul: 'Sungai yang Lupa Bernyanyi', sumber: 'Puisi disusun untuk CENDEKIA', isi: [
            'Dahulu sungai ini pandai bernyanyi\ngemericiknya menidurkan batu\nikan-ikan menari di air jernih\ndan kami melompat tanpa ragu',
            'Kini ia batuk setiap hari\nplastik menyumbat tenggorokannya\nbau busuk menggantikan wangi pagi\nhitam menyelimuti wajahnya',
            'Siapa yang mencuri lagunya?\nBatu diam, ikan tak menjawab\nhanya tangan kita yang tahu\ndan malu untuk mengaku',
            'Mari pulangkan suaranya\nsatu demi satu sampah kita angkat\nbiar anak-anak kelak mendengar\nsungai bernyanyi lebih kuat'] } },
        soal: [
          q('a', 'T2', 'pg', 'Kapan peristiwa pada bait pertama puisi "Tangan Ibu" terjadi?', ['Dini hari', 'Siang hari', 'Sore hari', 'Malam hari'], [0], ['Larik "Sebelum ayam membuka pagi" menunjukkan waktu sebelum matahari terbit.', 'Tidak ada kata yang menunjukkan siang.', 'Tidak ada kata yang menunjukkan sore.', 'Lampu baru disebut di bait ketiga dalam peristiwa lain.'], 'Perhatikan larik pertama.', 'struktur'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan puisi!', ['Ibu memasak sebelum pagi tiba.', 'Tangan anak lebih kecil daripada tangan Ibu.', 'Anak ingin menggantikan pekerjaan Ibu.'], [0, 1, 0], ['Sesuai. Bait pertama menyebut wajan dan api sebelum pagi.', 'Tidak sesuai. Bait keempat menyebut tangan anak kini lebih besar.', 'Sesuai. Bait kelima memuat larik "biar kugantikan menjaga api".'], 'Cocokkan setiap pernyataan dengan bait 1, 4, dan 5.', 'contoh', SESUAI),
          q('b', 'T4', 'jodoh', 'Lengkapi bagan isi puisi dengan menjodohkan setiap bait dan gagasannya!', ['Ajakan memulihkan sungai', 'Keadaan sungai yang tercemar', 'Rasa malu atas perbuatan manusia', 'Kenangan sungai yang jernih'], [3, 1, 2, 0], ['Kata "dahulu" dan "air jernih" menunjukkan kenangan.', 'Plastik dan bau busuk menunjukkan pencemaran.', 'Larik "malu untuk mengaku" menunjukkan rasa bersalah.', 'Kata "mari" menandai ajakan.'], 'Cari kata kunci di setiap bait, seperti "dahulu", "kini", dan "mari".', 'struktur', { kiri: ['Bait 1', 'Bait 2', 'Bait 3', 'Bait 4'] }),
          q('a', 'I4', 'pg', 'Apa makna larik "Tangan itu peta yang tua"?', ['Ibu sering menggambar peta perjalanan.', 'Ibu menyimpan peta milik keluarganya.', 'Tangan Ibu menunjukkan perjalanan hidupnya.', 'Tangan Ibu penuh dengan coretan tinta.'], [2], ['Peta di sini kiasan, bukan gambar yang dibuat Ibu.', 'Puisi tidak menyebut peta milik keluarga.', 'Garis dan kerut di tangan disamakan dengan jalan yang pernah dilalui.', 'Garis yang dimaksud adalah kerut, bukan tinta.'], 'Hubungkan dengan larik "garisnya jalan berliku" dan "menyimpan cerita".', 'bahasa'),
          q('a', 'T1', 'isian', 'Apa istilah untuk persamaan bunyi di akhir larik, seperti "gemetar" dan "mekar"?', null, ['rima', 'sajak', 'rima akhir'], ['Larik adalah baris puisi, sedangkan rima adalah persamaan bunyinya.'], 'Ingat empat bagian puisi pada langkah Struktur.', 'struktur'),
          q('a', 'I1', 'pgk', 'Sifat Ibu apa saja yang tergambar dalam puisi? Pilihlah semua jawaban yang benar!', ['Mudah marah', 'Penuh kasih', 'Rajin bekerja', 'Suka berboros'], [1, 2], ['Tidak ada larik yang menunjukkan kemarahan.', 'Ibu mengusap kening anak-anaknya.', 'Ibu sudah bekerja sebelum pagi tiba.', 'Ibu justru gemetar menghitung uang, tanda ia berhati-hati.'], 'Perhatikan tindakan Ibu di bait 1 dan bait 3.', 'contoh'),
          q('b', 'I4', 'pg', 'Apa makna larik "Kini ia batuk setiap hari"?', ['Penduduk sekitar sungai jatuh sakit.', 'Aliran sungai terganggu oleh sampah.', 'Suara sungai terdengar makin merdu.', 'Hujan turun di sungai setiap hari.'], [1], ['Kata "ia" merujuk pada sungai, bukan penduduk.', 'Larik berikutnya menyebut plastik menyumbat tenggorokannya.', 'Judul puisi justru menyebut sungai lupa bernyanyi.', 'Puisi tidak menyebutkan hujan.'], 'Baca larik berikutnya, lalu tentukan siapa yang dimaksud "ia".', 'bahasa'),
          q('b', 'I2', 'pg', 'Mengapa sungai dalam puisi itu "lupa bernyanyi"?', ['Batu-batu besar hanyut terbawa banjir.', 'Ikan-ikan berpindah ke sungai yang lain.', 'Anak-anak tidak lagi bermain di sana.', 'Manusia membuang sampah ke dalamnya.'], [3], ['Puisi menyebut batu diam, bukan hanyut.', 'Puisi tidak menceritakan perpindahan ikan.', 'Anak-anak yang tidak bermain adalah akibat, bukan sebab.', 'Plastik menyumbat sungai, dan "tangan kita yang tahu" menunjuk pada manusia.'], 'Hubungkan bait kedua dengan larik "hanya tangan kita yang tahu".', 'contoh'),
          q('b', 'E3', 'pgk', 'Perasaan apa saja yang paling sesuai muncul setelah membaca bait kedua dan ketiga? Pilihlah semua jawaban yang benar!', ['Sedih melihat sungai yang kotor', 'Gembira mendengar nyanyian sungai', 'Bersalah atas sikap manusia', 'Takut akan arus yang deras'], [0, 2], ['Bait kedua menggambarkan sungai yang bau dan menghitam.', 'Nyanyian sungai justru sudah hilang pada bait ini.', 'Bait ketiga menunjukkan rasa malu untuk mengaku.', 'Puisi tidak menggambarkan arus yang deras.'], 'Perhatikan pilihan kata seperti "batuk", "bau busuk", dan "malu".', 'bahasa'),
          q('b', 'E1', 'kategori', 'Tentukan apakah setiap tindakan berikut relevan dengan pesan puisi!', ['Mengadakan kerja bakti membersihkan sungai', 'Memindahkan sampah rumah ke tepi sungai', 'Mengurangi pemakaian kantong plastik'], [0, 1, 0], ['Relevan. Puisi mengajak mengangkat sampah satu demi satu.', 'Tidak relevan. Sampah di tepi sungai tetap dapat mencemari air.', 'Relevan. Plastik adalah penyebab yang disebut dalam puisi.'], 'Tentukan dulu ajakan pada bait keempat.', 'contoh', { kat: ['Relevan', 'Tidak relevan'] })] }]
  });
}

/* CENDEKIA: Keterampilan berbahasa untuk membaca: ide pokok, simpulan, dan makna kata. */
{
  const q = buatSoal, SESUAI = { kat: ['Sesuai', 'Tidak sesuai'] }, TEPAT = { kat: ['Tepat', 'Tidak tepat'] };

  MATERI.push({
    id: 'ide', grup: 'umum', judul: 'Ide Pokok',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Ide Pokok', blok: [
        { jenis: 'teks', isi: 'Temanmu bercerita panjang lebar tentang liburannya. Lalu kamu bertanya, "Jadi, intinya apa?" Dalam sebuah paragraf, inti itu disebut **ide pokok**. Jika menemukannya, kamu memahami paragraf dengan lebih cepat.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['membedakan ide pokok dan gagasan pendukung,', 'menemukan kalimat utama di awal atau akhir paragraf,', 'menyimpulkan ide pokok yang tidak tertulis langsung.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu ide pokok?', blok: [
        { jenis: 'teks', isi: 'Ide pokok adalah **gagasan utama** yang dibahas dalam satu paragraf. Nama lainnya adalah *gagasan utama* atau *pikiran utama*.\n\nKalimat yang memuat ide pokok disebut **kalimat utama**. Kalimat lain berisi **gagasan pendukung**, yaitu contoh, alasan, atau rincian.' },
        { jenis: 'sortir', id: 'jenis', judul: 'Ide pokok atau pendukung?', petunjuk: 'Keempat kalimat ini berasal dari satu paragraf tentang manfaat bambu.', pilihan: ['Ide pokok', 'Pendukung'], isi: [
          { t: 'Bambu memiliki banyak kegunaan bagi manusia.', k: 0, b: 'Kalimat ini paling umum dan mencakup semua kalimat lain.' },
          { t: 'Batangnya dapat dijadikan tiang dan dinding rumah.', k: 1, b: 'Ini salah satu contoh kegunaan bambu.' },
          { t: 'Tunas mudanya diolah menjadi sayur rebung.', k: 1, b: 'Ini contoh lain dari kegunaan bambu.' },
          { t: 'Serat bambu juga dapat dianyam menjadi keranjang.', k: 1, b: 'Kata "juga" menunjukkan bahwa kalimat ini menambah contoh.' }] },
        { jenis: 'banding', judul: 'Topik dan ide pokok itu berbeda', isi: [
          { n: 'Topik', d: 'Hal yang dibicarakan. Biasanya berupa **satu atau dua kata**.', c: 'Bambu' },
          { n: 'Ide pokok', d: 'Hal penting yang **dinyatakan tentang** topik itu.', c: 'Bambu memiliki banyak kegunaan.' }] }] },
      { id: 'cara', nama: 'Cara', judul: 'Cara menemukan ide pokok', blok: [
        { jenis: 'bagan', id: 'letak', petunjuk: 'Ide pokok bisa berada di beberapa tempat. Ketuk setiap jenis paragraf.', isi: [
          { p: 'umum', n: 'Deduktif', a: 'Di awal', d: 'Kalimat utama ada di awal, lalu diikuti rincian.', c: 'Kucing pandai menjaga kebersihan. Ia menjilati bulunya setiap hari.' },
          { p: 'bagian', n: 'Induktif', a: 'Di akhir', d: 'Rincian disebut dulu, lalu ditutup dengan kalimat utama. Penandanya antara lain "jadi" dan "dengan demikian".', c: 'Ia menjilati bulu dan mengubur kotorannya. Jadi, kucing pandai menjaga kebersihan.' },
          { p: 'puncak', n: 'Campuran', a: 'Awal, akhir', d: 'Kalimat utama di awal ditegaskan lagi di akhir dengan kata berbeda.', c: 'Kucing itu bersih. Ia menjilati bulunya. Memang, kebersihan adalah sifatnya.' },
          { p: 'tutup', n: 'Tersirat', a: 'Tidak tertulis', d: 'Tidak ada kalimat utama. Pembaca menyimpulkan sendiri dari semua rincian. Paragraf cerita sering seperti ini.', c: 'Lampu dipadamkan. Pintu dikunci. Jalan sudah kosong. (Ide pokok: suasana malam yang sepi)' }] },
        { jenis: 'susun', id: 'urut', judul: 'Susun langkahnya', petunjuk: 'Ketuk langkah menemukan ide pokok sesuai urutan. Ketuk lagi untuk membatalkan.', acak: [2, 0, 3, 1], isi: [
          'Baca seluruh paragraf sampai selesai.',
          'Setelah membacanya, tentukan topik yang dibicarakan.',
          'Cari kalimat yang paling umum tentang topik itu.',
          'Terakhir, periksa apakah kalimat lain mendukung kalimat tersebut.'],
          bahas: 'Topik baru dapat ditentukan setelah paragraf dibaca. Kalimat yang dipilih perlu diperiksa pada langkah terakhir.', bantu: 'Perhatikan kata "setelah membacanya", "topik itu", dan "terakhir".' },
        { jenis: 'lengkapi', id: 'uji', judul: 'Coba sekarang', petunjuk: 'Pilih jawaban yang paling tepat.', isi: [
          { a: 'Kalimat utama yang berada di akhir paragraf menandakan paragraf', z: '.', o: ['deduktif', 'induktif', 'tersirat'], k: 1, b: 'Paragraf induktif bergerak dari rincian menuju kalimat utama.' },
          { a: 'Contoh dan alasan dalam paragraf termasuk', z: '.', o: ['gagasan pendukung', 'ide pokok', 'topik'], k: 0, b: 'Contoh dan alasan menjelaskan ide pokok.' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Pasar Terapung yang Tetap Bertahan', sumber: 'Teks disusun untuk CENDEKIA', isi: [
          '(1) Pasar terapung memiliki cara berdagang yang unik. Pedagang menjual barangnya dari atas perahu kecil. Pembeli juga datang dengan perahu. Mereka saling mendekat dan bertukar barang di sungai. Transaksi berlangsung sambil perahu bergoyang pelan.',
          '(2) Pedagang mulai mendayung sebelum matahari terbit. Pisang, jeruk, dan sayur sudah tertata di perahu. Sebagian pedagang menyiapkan kue dan teh hangat. Pada pukul enam, sungai sudah penuh dengan pembeli. Dua jam kemudian, perahu mulai kembali pulang. Jadi, kegiatan pasar terapung hanya berlangsung pada pagi hari.',
          '(3) Jumlah pedagang sempat menurun dalam beberapa tahun. Jalan darat makin baik dan toko makin banyak. Pembeli merasa lebih mudah berbelanja di darat. Anak muda juga jarang meneruskan usaha orang tuanya. Beberapa perahu akhirnya hanya terikat di dermaga.',
          '(4) Warga tidak tinggal diam melihat keadaan itu. Mereka membentuk kelompok pedagang perahu. Kelompok itu mengadakan pelatihan mendayung bagi remaja. Mereka juga mengatur jadwal agar pasar selalu ramai. Setiap akhir pekan, ada lomba menghias perahu. Wisatawan pun mulai berdatangan dari berbagai kota.',
          '(5) Kini pasar terapung menjadi kebanggaan warga. Pedagang memperoleh penghasilan tambahan dari wisatawan. Remaja mengenal kembali kebiasaan leluhurnya. Sungai juga dijaga agar tetap bersih. Tanpa sungai yang bersih, perahu sulit melintas. Tradisi lama ternyata dapat hidup bersama perubahan.',
          '(6) Seorang nenek masih berdagang di sana sampai sekarang. Ia sudah mendayung sejak berusia belasan tahun. Tangannya keriput, tetapi kayuhannya tetap kuat. "Sungai ini rumah kedua saya," katanya.'] } },
        soal: [
          q('a', 'I1', 'pg', 'Apa ide pokok paragraf (1)?', ['Perahu pedagang berukuran kecil', 'Cara berdagang di pasar terapung unik', 'Pembeli datang dengan perahu sendiri', 'Perahu bergoyang saat ada transaksi'], [1], ['Ukuran perahu hanya rincian.', 'Kalimat pertama ini paling umum dan dijelaskan oleh kalimat lain.', 'Kedatangan pembeli hanya salah satu contoh keunikannya.', 'Goyangan perahu hanya rincian suasana.'], 'Cari kalimat yang mencakup semua kalimat lain.', 'pengertian'),
          q('a', 'I1', 'pg', 'Di mana letak kalimat utama paragraf (2)?', ['Di awal paragraf', 'Di tengah paragraf', 'Di awal dan akhir', 'Di akhir paragraf'], [3], ['Kalimat pertama hanya menyebut kegiatan pedagang.', 'Kalimat di tengah berisi rincian barang dan waktu.', 'Kalimat awalnya tidak menyatakan gagasan yang sama.', 'Kalimat terakhir menyimpulkan semua rincian dan diawali kata "Jadi".'], 'Cari kata penanda simpulan.', 'cara'),
          q('a', 'I1', 'pgk', 'Gagasan pendukung apa saja yang terdapat dalam paragraf (3)? Pilihlah semua jawaban yang benar!', ['Jalan darat makin baik.', 'Warga membentuk kelompok.', 'Anak muda jarang meneruskan usaha.', 'Wisatawan datang dari berbagai kota.'], [0, 2], ['Gagasan ini menjelaskan mengapa pembeli berpindah ke darat.', 'Gagasan ini terdapat dalam paragraf (4).', 'Gagasan ini menjelaskan mengapa pedagang berkurang.', 'Gagasan ini terdapat dalam paragraf (4).'], 'Cari alasan menurunnya jumlah pedagang.', 'pengertian'),
          q('a', 'T4', 'jodoh', 'Jodohkan setiap paragraf dengan ide pokoknya!', ['Usaha warga menghidupkan pasar', 'Penurunan jumlah pedagang', 'Pasar menjadi kebanggaan warga', 'Kegiatan pasar pada pagi hari'], [3, 1, 0, 2], ['Semua rincian menyebut kegiatan sebelum dan sesudah pukul enam.', 'Kalimat pertamanya menyebut penurunan, lalu diikuti penyebabnya.', 'Pelatihan, jadwal, dan lomba adalah usaha warga.', 'Kalimat pertamanya menyebut kebanggaan, lalu diikuti hasilnya.'], 'Tentukan kalimat paling umum dalam setiap paragraf.', 'cara', { kiri: ['Paragraf (2)', 'Paragraf (3)', 'Paragraf (4)', 'Paragraf (5)'] }),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Pasar terapung ramai sampai sore hari.', 'Remaja mendapat pelatihan mendayung.', 'Ada lomba menghias perahu setiap akhir pekan.'], [1, 0, 0], ['Tidak sesuai. Perahu mulai pulang dua jam setelah pukul enam.', 'Sesuai. Pernyataan ini tertulis di paragraf (4).', 'Sesuai. Pernyataan ini tertulis di paragraf (4).'], 'Cocokkan setiap pernyataan dengan paragraf (2) dan (4).', 'cara', SESUAI),
          q('a', 'I1', 'pg', 'Apa ide pokok yang tersirat dalam paragraf (6)?', ['Kesetiaan seorang nenek pada pekerjaannya', 'Kesedihan seorang nenek di tepi sungai', 'Kesulitan seorang nenek mendayung perahu', 'Keinginan seorang nenek pindah rumah'], [0], ['Ia berdagang sejak muda dan menganggap sungai sebagai rumah kedua.', 'Tidak ada kata yang menunjukkan kesedihan.', 'Kayuhannya justru masih kuat.', 'Ungkapan "rumah kedua" berarti ia merasa betah, bukan ingin pindah.'], 'Gabungkan semua rincian, lalu tanyakan apa yang ditunjukkannya.', 'cara'),
          q('a', 'T1', 'isian', 'Apa istilah untuk kalimat yang memuat ide pokok?', null, ['kalimat utama', 'utama'], ['Kalimat utama memuat ide pokok, sedangkan kalimat penjelas memuat gagasan pendukung.'], 'Baca kembali pengertian ide pokok.', 'pengertian'),
          q('a', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap penilaian terhadap teks!', ['Kalimat tentang sungai bersih mendukung paragraf (5).', 'Paragraf (4) menjelaskan akibat dari paragraf (5).', 'Judul teks sesuai dengan isi keseluruhannya.'], [0, 1, 0], ['Tepat. Sungai yang bersih membuat pasar dapat terus berjalan.', 'Tidak tepat. Usaha warga di paragraf (4) justru menjadi sebab keberhasilan di paragraf (5).', 'Tepat. Teks menunjukkan bahwa pasar itu masih hidup sampai sekarang.'], 'Hubungkan ide pokok setiap paragraf.', 'cara', TEPAT)] }]
  });

  MATERI.push({
    id: 'sim', grup: 'umum', judul: 'Simpulan',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Simpulan', blok: [
        { jenis: 'teks', isi: 'Sepatu di teras basah, payung terbuka di lantai, dan rambut kakakmu lembap. Tidak ada yang memberitahumu, tetapi kamu tahu bahwa di luar baru saja hujan. Kamu sedang menarik **simpulan**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['menarik simpulan dari beberapa informasi,', 'membedakan simpulan, ringkasan, dan tebakan,', 'memeriksa apakah sebuah simpulan didukung teks.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu simpulan?', blok: [
        { jenis: 'teks', isi: 'Simpulan adalah **pendapat akhir** yang diperoleh dengan menghubungkan beberapa informasi. Simpulan tidak selalu tertulis dalam teks, tetapi **harus didukung** oleh isi teks.\n\nKata yang baku untuk hasilnya adalah *simpulan*. Kata *kesimpulan* juga sering dipakai dan tercatat dalam KBBI.' },
        { jenis: 'sortir', id: 'dukung', judul: 'Didukung atau tidak?', petunjuk: 'Informasinya: "Rina membawa tiga buku ke mana pun. Ia membaca di bus dan di kantin." Periksa setiap simpulan.', pilihan: ['Didukung', 'Tidak'], isi: [
          { t: 'Rina gemar membaca.', k: 0, b: 'Kebiasaan membaca di banyak tempat mendukung simpulan ini.' },
          { t: 'Rina ingin menjadi penulis.', k: 1, b: 'Cita-cita Rina tidak disebut atau diisyaratkan.' },
          { t: 'Rina memanfaatkan waktu luangnya.', k: 0, b: 'Bus dan kantin adalah tempat menunggu atau beristirahat.' },
          { t: 'Rina tidak mempunyai teman.', k: 1, b: 'Tidak ada informasi tentang teman Rina.' }] },
        { jenis: 'banding', judul: 'Jangan tertukar dengan ringkasan', isi: [
          { n: 'Simpulan', d: 'Berisi **pemahaman baru** dari hubungan antarinformasi.', c: 'Rina gemar membaca.' },
          { n: 'Ringkasan', d: 'Berisi **isi teks** yang dipendekkan.', c: 'Rina membawa buku dan membacanya di bus dan kantin.' }] }] },
      { id: 'cara', nama: 'Cara', judul: 'Cara menarik simpulan', blok: [
        { jenis: 'susun', id: 'urut', judul: 'Susun langkahnya', petunjuk: 'Ketuk langkah sesuai urutan. Ketuk lagi untuk membatalkan.', acak: [1, 3, 0, 2], isi: [
          'Catat informasi penting dari teks.',
          'Cari hubungan di antara informasi yang sudah dicatat.',
          'Rumuskan hubungan itu menjadi satu kalimat simpulan.',
          'Periksa kembali apakah simpulan itu didukung oleh teks.'],
          bahas: 'Setiap langkah memakai hasil langkah sebelumnya: catatan, hubungan, simpulan, lalu pemeriksaan.', bantu: 'Perhatikan frasa "yang sudah dicatat", "hubungan itu", dan "simpulan itu".' },
        { jenis: 'kartu', id: 'salah', petunjuk: 'Tiga kesalahan yang sering terjadi. Ketuk untuk melihat contohnya.', isi: [
          { n: 'Terlalu luas', d: 'Simpulan memakai kata *semua* atau *selalu*, padahal teks hanya membahas sebagian.', c: 'Dua siswa terlambat. Simpulan keliru: **semua** siswa malas.' },
          { n: 'Menambah informasi', d: 'Simpulan memuat hal yang tidak ada dalam teks.', c: 'Toko itu tutup. Simpulan keliru: pemiliknya **pindah ke luar negeri**.' },
          { n: 'Sebab-akibat terbalik', d: 'Simpulan menukar sebab dan akibat.', c: 'Jalan basah karena hujan. Simpulan keliru: hujan turun **karena jalan basah**.' }] },
        { jenis: 'lengkapi', id: 'uji', judul: 'Coba sekarang', petunjuk: 'Pilih simpulan yang paling tepat.', isi: [
          { a: 'Penjual es laris saat kemarau dan sepi saat hujan. Jadi,', z: '.', o: ['cuaca memengaruhi penjualan es', 'es hanya dijual saat kemarau', 'semua orang menyukai es'], k: 0, b: 'Perbedaan penjualan sejalan dengan perbedaan cuaca.' },
          { a: 'Nilai Dodi naik setelah ia belajar setiap malam. Jadi,', z: '.', o: ['Dodi siswa terpandai', 'soal ujiannya mudah', 'belajar teratur membantu Dodi'], k: 2, b: 'Simpulan ini menghubungkan kebiasaan belajar dengan hasilnya.' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Kebun di Atap Sekolah', sumber: 'Teks dan data di dalamnya rekaan, disusun untuk CENDEKIA', isi: [
          'SMP Cakrawala tidak memiliki halaman yang luas. Hampir seluruh lahannya sudah menjadi bangunan. Namun, sekolah itu mempunyai atap datar yang kosong. Dua tahun lalu, siswa mengusulkan kebun di sana. Kepala sekolah menyetujui usul tersebut.',
          'Siswa memulai dengan dua puluh pot kecil. Mereka menanam kangkung, bayam, dan cabai. Pada bulan pertama, banyak tanaman layu. Panas matahari di atap ternyata sangat kuat. Siswa lalu memasang jaring peneduh di atas pot. Setelah itu, sebagian besar tanaman tumbuh subur.',
          'Air juga menjadi masalah pada awalnya. Siswa harus mengangkat ember dari lantai bawah. Mereka kemudian membuat penampung air hujan. Air dari penampung dialirkan melalui selang kecil. Pekerjaan menyiram kini selesai dalam sepuluh menit. Dahulu, pekerjaan itu memerlukan satu jam.',
          'Hasil panen dibagikan kepada kantin sekolah. Kantin mengolahnya menjadi sayur untuk makan siang. Siswa lebih bersemangat menghabiskan sayur tersebut. Mereka tahu siapa yang menanam dan merawatnya. Sisa sayur di piring pun berkurang.',
          'Kebun itu juga mengubah suhu ruangan. Kelas di bawah kebun terasa lebih sejuk. Guru mencatat penurunan suhu sebesar dua derajat. Kipas angin tidak lagi menyala sepanjang hari.',
          'Kini jumlah pot sudah mencapai dua ratus. Setiap kelas merawat satu bagian kebun. Sekolah lain mulai datang untuk belajar. Siswa menjelaskan sendiri cara merawat tanaman kepada tamu. Tahun depan, mereka ingin menanam tomat dan stroberi. Mereka juga akan mencatat setiap hasil panennya.'] } },
        soal: [
          q('a', 'I1', 'pg', 'Simpulan apa yang tepat tentang kebun di atap sekolah itu?', ['Kebun itu hanya bermanfaat bagi kantin.', 'Kebun itu memberi beberapa manfaat bagi sekolah.', 'Kebun itu lebih baik daripada halaman luas.', 'Kebun itu dapat dibuat tanpa perawatan.'], [1], ['Manfaatnya juga terasa pada suhu kelas dan kebiasaan makan.', 'Teks menyebut panen, suhu yang turun, dan sisa sayur yang berkurang.', 'Teks tidak membandingkan kebun atap dengan halaman.', 'Siswa justru menyiram dan memasang jaring peneduh.'], 'Kumpulkan semua hasil yang disebut di paragraf 4 dan 5.', 'cara'),
          q('a', 'I2', 'pg', 'Mengapa sebagian besar tanaman akhirnya tumbuh subur?', ['Karena potnya diganti dengan yang besar', 'Karena jenis tanamannya diganti semua', 'Karena panas matahari sudah dikurangi', 'Karena siswa menyiramnya sepanjang hari'], [2], ['Teks tidak menyebut penggantian pot.', 'Teks tidak menyebut penggantian tanaman.', 'Jaring peneduh dipasang karena panas di atap sangat kuat.', 'Penyiraman hanya memerlukan sepuluh menit.'], 'Hubungkan jaring peneduh dengan kalimat sesudahnya.', 'cara'),
          q('a', 'I1', 'pgk', 'Simpulan apa saja yang didukung oleh teks? Pilihlah semua jawaban yang benar!', ['Siswa mampu mencari jalan keluar dari masalah.', 'Semua sekolah harus membuat kebun di atap.', 'Kangkung adalah sayur yang paling disukai siswa.', 'Penampung air membuat penyiraman lebih cepat.'], [0, 3], ['Siswa mengatasi masalah panas dan air.', 'Simpulan ini terlalu luas dan tidak didukung teks.', 'Teks tidak menyebutkan sayur yang paling disukai.', 'Waktu menyiram turun dari satu jam menjadi sepuluh menit.'], 'Cari bukti untuk setiap simpulan.', 'pengertian'),
          q('a', 'T3', 'kategori', 'Tentukan Sesuai atau Tidak sesuai untuk setiap pernyataan berdasarkan teks!', ['Kebun dimulai dengan dua ratus pot.', 'Setiap kelas merawat satu bagian kebun.', 'Suhu kelas turun sebesar dua derajat.'], [1, 0, 0], ['Tidak sesuai. Kebun dimulai dengan dua puluh pot.', 'Sesuai. Pernyataan ini tertulis di paragraf terakhir.', 'Sesuai. Pernyataan ini tertulis di paragraf 5.'], 'Cocokkan angka dalam pernyataan dengan teks.', 'cara', SESUAI),
          q('a', 'I2', 'pg', 'Mengapa siswa lebih bersemangat menghabiskan sayur di kantin?', ['Mereka mengenal orang yang menanamnya.', 'Mereka mendapat hadiah dari kantin.', 'Mereka diwajibkan oleh kepala sekolah.', 'Mereka membawa bekal lebih sedikit.'], [0], ['Teks menyebut siswa tahu siapa yang menanam dan merawatnya.', 'Teks tidak menyebutkan hadiah.', 'Teks tidak menyebutkan kewajiban.', 'Teks tidak membahas bekal siswa.'], 'Baca dua kalimat terakhir di paragraf 4.', 'cara'),
          q('a', 'I3', 'pg', 'Apa yang paling mungkin dilakukan siswa jika tomat mereka layu?', ['Menutup kebun untuk sementara waktu', 'Menyerahkan kebun kepada petugas', 'Membeli tomat dari pasar terdekat', 'Mencari penyebab lalu memperbaikinya'], [3], ['Siswa tidak menyerah ketika tanaman pertama layu.', 'Setiap kelas merawat kebunnya sendiri.', 'Membeli tomat tidak menyelesaikan masalah kebun.', 'Cara ini sudah mereka lakukan saat menghadapi panas dan air.'], 'Lihat kebiasaan siswa saat menghadapi masalah.', 'pengertian'),
          q('a', 'T1', 'isian', 'Apa sebutan untuk isi teks yang dipendekkan tanpa menambah pemahaman baru?', null, ['ringkasan', 'rangkuman'], ['Simpulan memuat pemahaman baru, sedangkan ringkasan hanya memendekkan isi teks.'], 'Bandingkan dua istilah pada langkah Pengertian.', 'pengertian'),
          q('a', 'E2', 'kategori', 'Tentukan Tepat atau Tidak tepat untuk setiap simpulan tentang teks tersebut!', ['Usul siswa dapat membawa perubahan bagi sekolah.', 'Semua tanaman pasti gagal pada bulan pertama.', 'Kebun membantu menghemat pemakaian kipas angin.'], [0, 1, 0], ['Tepat. Kebun itu berawal dari usul siswa.', 'Tidak tepat. Simpulan ini terlalu luas karena teks hanya menyebut banyak tanaman layu.', 'Tepat. Kipas angin tidak lagi menyala sepanjang hari.'], 'Waspadai kata "semua" dan "pasti".', 'cara', TEPAT)] }]
  });

  MATERI.push({
    id: 'mak', grup: 'umum', judul: 'Makna Kata',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Makna Kata', blok: [
        { jenis: 'teks', isi: 'Paman pulang membawa **buah tangan**. Adikmu menunggu buah, tetapi yang keluar dari tas adalah baju. Satu kata bisa memiliki makna yang berbeda. Kuncinya adalah melihat **kalimat di sekitarnya**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['membedakan makna sebenarnya dan makna kias,', 'menebak arti kata dari kalimat di sekitarnya,', 'mengenali sinonim, antonim, dan ungkapan.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Satu kata, banyak makna', blok: [
        { jenis: 'teks', isi: '**Makna denotatif** adalah makna sebenarnya, seperti dalam kamus. **Makna konotatif** adalah makna kias atau makna yang membawa perasaan tertentu.\n\nUntuk menentukan makna, bacalah kalimatnya secara utuh.' },
        { jenis: 'sortir', id: 'makna', judul: 'Makna sebenarnya atau kias?', petunjuk: 'Perhatikan frasa di dalam tanda kutip.', pilihan: ['Sebenarnya', 'Kias'], isi: [
          { t: 'Andi mendapat "lampu hijau" dari ayahnya untuk berkemah.', k: 1, b: 'Lampu hijau di sini berarti izin.' },
          { t: 'Mobil berjalan setelah "lampu hijau" menyala.', k: 0, b: 'Kalimat ini membicarakan lampu lalu lintas.' },
          { t: 'Ia menjadi "tulang punggung" keluarganya.', k: 1, b: 'Tulang punggung di sini berarti orang yang menafkahi keluarga.' },
          { t: 'Duduk membungkuk dapat mengganggu "tulang punggung".', k: 0, b: 'Kalimat ini membicarakan bagian tubuh.' }] },
        { jenis: 'banding', judul: 'Sinonim dan antonim', isi: [
          { n: 'Sinonim', d: 'Kata yang maknanya **sama atau mirip**.', c: 'pandai dan cerdas' },
          { n: 'Antonim', d: 'Kata yang maknanya **berlawanan**.', c: 'rajin dan malas' }] }] },
      { id: 'cara', nama: 'Cara', judul: 'Cara menebak arti kata', blok: [
        { jenis: 'kartu', id: 'petunjuk', petunjuk: 'Kalimat sering menyimpan petunjuk. Ketuk setiap kartu.', isi: [
          { n: 'Petunjuk definisi', d: 'Arti kata dijelaskan langsung. Penandanya *adalah, yaitu,* atau *merupakan*.', c: '**Nektar**, yaitu cairan manis pada bunga, disukai lebah.' },
          { n: 'Petunjuk contoh', d: 'Arti kata terlihat dari contoh. Penandanya *misalnya* atau *seperti*.', c: '**Unggas** seperti ayam dan bebek dipelihara warga.' },
          { n: 'Petunjuk lawan kata', d: 'Arti kata terlihat dari pertentangan. Penandanya *tetapi* atau *sebaliknya*.', c: 'Kakaknya **boros**, tetapi adiknya sangat hemat.' },
          { n: 'Ungkapan', d: 'Gabungan kata dengan makna baru yang tidak dapat diartikan satu per satu.', c: '**Ringan tangan** berarti suka menolong.' }] },
        { jenis: 'lengkapi', id: 'uji', judul: 'Tebak artinya', petunjuk: 'Pilih arti yang paling tepat.', isi: [
          { a: '"Airnya keruh, tidak lagi jernih." Kata "keruh" berarti', z: '.', o: ['sangat dingin', 'tidak bening', 'mengalir deras'], k: 1, b: 'Frasa "tidak lagi jernih" menjadi petunjuk lawan kata.' },
          { a: '"Ia besar kepala setelah menang." Ungkapan "besar kepala" berarti', z: '.', o: ['sombong', 'pusing', 'pintar'], k: 0, b: 'Besar kepala adalah ungkapan untuk orang yang sombong.' },
          { a: 'Sinonim kata "gembira" adalah', z: '.', o: ['murung', 'tenang', 'senang'], k: 2, b: 'Murung adalah antonimnya, sedangkan tenang memiliki makna lain.' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Bengkel Kecil Bu Marni', sumber: 'Cerita disusun untuk CENDEKIA', isi: [
          'Bengkel sepeda di sudut gang itu tidak pernah sepi. Pemiliknya seorang perempuan bernama Bu Marni. Dahulu, banyak orang memandangnya sebelah mata. Mereka ragu seorang ibu dapat memperbaiki sepeda. Bu Marni tidak berkecil hati mendengar bisikan itu.',
          'Setiap pagi, ia membanting tulang di bengkelnya. Tangannya cekatan melepas roda dan memasang rantai. Pekerjaan sulit pun selesai dalam waktu singkat. Pelanggan yang semula ragu akhirnya angkat topi. Kabar tentang keahliannya cepat tersebar ke kampung lain.',
          'Bu Marni juga dikenal ringan tangan. Ia sering memperbaiki sepeda siswa tanpa bayaran. "Sekolah tidak boleh berhenti karena ban bocor," katanya. Siswa membalas kebaikannya dengan membantu merapikan bengkel. Mereka menyapu lantai dan menata perkakas. Obeng, tang, dan kunci kembali pada tempatnya.',
          'Suatu hari, sebuah bengkel besar berdiri di seberang jalan. Peralatannya modern, sedangkan peralatan Bu Marni sudah usang. Sebagian tetangga khawatir bengkel kecil itu akan gulung tikar. Selama sebulan, pelanggannya memang menurun. Namun, Bu Marni tetap berkepala dingin. Ia menyambut setiap pelanggan dengan senyum yang sama.',
          'Perlahan, pelanggan lama datang kembali. Mereka merindukan kejujuran dan obrolan hangatnya. Bu Marni selalu menjelaskan kerusakan apa adanya. Ia tidak pernah melebih-lebihkan biaya perbaikan. Pemilik bengkel besar bahkan datang untuk berkenalan. Kini mereka saling membantu ketika pekerjaan menumpuk.',
          'Di dinding bengkel, tergantung papan kecil buatan siswa. Tulisannya sederhana, yaitu "Tangan Emas Bu Marni". Setiap kali membacanya, mata Bu Marni berkaca-kaca. Baginya, papan itu lebih berharga daripada piala.'] } },
        soal: [
          q('a', 'I4', 'pg', 'Apa makna "memandang sebelah mata" dalam paragraf pertama?', ['Menutup satu mata', 'Melihat dari jauh', 'Meremehkan orang', 'Mengagumi orang'], [2], ['Ini makna sebenarnya, padahal ungkapan itu bermakna kias.', 'Jarak tidak dibicarakan dalam kalimat itu.', 'Kalimat berikutnya menyebut mereka ragu pada kemampuan Bu Marni.', 'Orang-orang itu ragu, bukan kagum.'], 'Baca kalimat sesudahnya untuk mencari petunjuk.', 'cara'),
          q('a', 'I4', 'jodoh', 'Jodohkan setiap ungkapan dengan maknanya!', ['Suka menolong', 'Bekerja keras', 'Tetap tenang', 'Bangkrut'], [1, 0, 3, 2], ['Bu Marni bekerja setiap pagi di bengkelnya.', 'Bu Marni memperbaiki sepeda siswa tanpa bayaran.', 'Tetangga khawatir karena ada pesaing baru.', 'Bu Marni tetap tersenyum meskipun pelanggan menurun.'], 'Cari ungkapannya dalam teks, lalu baca kalimat di dekatnya.', 'cara', { kiri: ['Membanting tulang', 'Ringan tangan', 'Gulung tikar', 'Berkepala dingin'] }),
          q('a', 'T1', 'pg', 'Apa arti kata "cekatan" dalam paragraf kedua?', ['Cepat dan terampil', 'Kuat dan kasar', 'Lambat dan teliti', 'Kotor dan berminyak'], [0], ['Pekerjaan sulit selesai dalam waktu singkat, jadi ia cepat dan mahir.', 'Teks tidak menyebut tangannya kasar.', 'Kata lambat berlawanan dengan "waktu singkat".', 'Keadaan tangan tidak dibicarakan di sini.'], 'Kalimat berikutnya menjelaskan hasil pekerjaannya.', 'cara'),
          q('a', 'T1', 'isian', 'Kata apa di paragraf keempat yang menjadi lawan makna kata "modern"?', null, ['usang'], ['Kata "sedangkan" mempertentangkan peralatan modern dengan peralatan yang usang.'], 'Cari kata penghubung "sedangkan".', 'pengertian'),
          q('a', 'T1', 'pgk', 'Benda apa saja yang termasuk "perkakas" menurut teks? Pilihlah semua jawaban yang benar!', ['Obeng', 'Papan', 'Tang', 'Piala'], [0, 2], ['Obeng disebut sebagai contoh setelah kata perkakas.', 'Papan adalah hiasan di dinding bengkel.', 'Tang disebut sebagai contoh setelah kata perkakas.', 'Piala hanya dipakai sebagai pembanding.'], 'Baca kalimat setelah kata "perkakas".', 'cara'),
          q('a', 'I4', 'pg', 'Apa makna julukan "Tangan Emas" bagi Bu Marni?', ['Kaya karena bengkelnya', 'Mahir dalam pekerjaannya', 'Gemar memakai perhiasan', 'Pandai mengumpulkan emas'], [1], ['Papan itu memuji keahlian, bukan kekayaan.', 'Tangan emas adalah kiasan untuk orang yang hasil kerjanya bagus.', 'Teks tidak menyebut perhiasan.', 'Emas di sini bukan makna sebenarnya.'], 'Hubungkan julukan itu dengan keahliannya di paragraf kedua.', 'pengertian'),
          q('a', 'E2', 'kategori', 'Tentukan apakah setiap kata bercetak kutip memakai makna Sebenarnya atau Kias!', ['Bengkel besar "berdiri" di seberang jalan.', 'Pelanggan akhirnya "angkat topi".', 'Siswa "menyapu" lantai bengkel.'], [0, 1, 0], ['Sebenarnya. "Berdiri" lazim dipakai untuk bangunan yang didirikan.', 'Kias. "Angkat topi" berarti merasa kagum atau hormat.', 'Sebenarnya. Siswa benar-benar membersihkan lantai.'], 'Tanyakan apakah tindakan itu benar-benar terjadi.', 'pengertian', { kat: ['Sebenarnya', 'Kias'] }),
          q('a', 'I1', 'pg', 'Sifat Bu Marni apa yang tergambar dalam paragraf kelima?', ['Jujur', 'Pemalu', 'Boros', 'Gigih'], [0], ['Ia menjelaskan kerusakan apa adanya dan tidak melebihkan biaya.', 'Ia justru senang mengobrol dengan pelanggan.', 'Teks tidak membahas cara Bu Marni memakai uang.', 'Kegigihan lebih tampak di paragraf kedua, bukan di paragraf ini.'], 'Perhatikan frasa "apa adanya".', 'cara')] }]
  });
}

/* CENDEKIA: Keterampilan berbahasa tentang kaidah: kata baku, ejaan, dan kalimat efektif.
 * Rujukan: KBBI dan EYD Edisi V. Aspek K dipakai karena kaidah bukan bagian soal TKA membaca. */
{
  const q = buatSoal;
  const TEPAT = { kat: ['Tepat', 'Tidak tepat'] };

  MATERI.push({
    id: 'bak', grup: 'umum', judul: 'Kata Baku dan Tidak Baku',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Kata Baku dan Tidak Baku', blok: [
        { jenis: 'teks', isi: 'Di papan apotek tertulis "Apotik Sehat". Di kasir, orang diminta "mengantri". Kedua kata itu sering kita lihat, tetapi penulisan bakunya adalah **apotek** dan **mengantre**. Yang sering dipakai belum tentu baku.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['membedakan kata baku dan tidak baku,', 'mengenali pola kesalahan yang sering terjadi,', 'memakai kata baku dalam tulisan resmi.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu kata baku?', blok: [
        { jenis: 'teks', isi: 'Kata baku adalah kata yang penulisannya **sesuai dengan kaidah** bahasa Indonesia. Rujukannya adalah **Kamus Besar Bahasa Indonesia (KBBI)**.\n\nKata baku dipakai dalam situasi resmi, seperti surat, laporan, dan pidato. Dalam obrolan santai, kata tidak baku masih wajar dipakai.' },
        { jenis: 'sortir', id: 'baku', judul: 'Baku atau tidak baku?', petunjuk: 'Tebak dulu, lalu lihat penjelasannya.', pilihan: ['Baku', 'Tidak baku'], isi: [
          { t: 'nasehat', k: 1, b: 'Bentuk bakunya "nasihat", dengan huruf i.' },
          { t: 'izin', k: 0, b: 'Benar. Bentuk "ijin" tidak baku.' },
          { t: 'resiko', k: 1, b: 'Bentuk bakunya "risiko", dengan huruf i di awal.' },
          { t: 'cabai', k: 0, b: 'Benar. Bentuk "cabe" tidak baku.' },
          { t: 'jadual', k: 1, b: 'Bentuk bakunya "jadwal", dengan huruf w.' }] },
        { jenis: 'banding', judul: 'Sesuaikan dengan situasinya', isi: [
          { n: 'Situasi resmi', d: 'Gunakan kata **baku**.', c: 'Saya memohon izin karena sakit.' },
          { n: 'Obrolan santai', d: 'Kata tidak baku **masih wajar**.', c: 'Aku nggak masuk, ya. Lagi sakit.' }] }] },
      { id: 'cara', nama: 'Pola', judul: 'Pola yang mudah diingat', blok: [
        { jenis: 'kartu', id: 'pola', petunjuk: 'Banyak kesalahan memiliki pola yang sama. Ketuk setiap kartu.', isi: [
          { n: 'F dan V', d: 'Kata *aktif* memakai f, tetapi bentuk turunannya *aktivitas* memakai v karena diserap utuh dari bahasa asing.', c: '**aktivitas**, **efektivitas**, **produktivitas**' },
          { n: 'E dan I', d: 'Huruf e dan i sering tertukar.', c: '**nasihat**, **risiko**, **praktik**, **apotek**, **antre**' },
          { n: 'Z dan J', d: 'Beberapa kata memakai z, bukan j.', c: '**izin**, **zaman**, **ijazah**, **azan**' },
          { n: 'Huruf berlebih', d: 'Beberapa kata sering ditambah huruf yang tidak perlu.', c: '**silakan** (bukan silahkan), **napas** (bukan nafas), **sekadar** (bukan sekedar)' },
          { n: 'Awalan me-', d: 'Kata dasar *ubah* menjadi *mengubah*. Bentuk "merubah" tidak baku karena kata dasarnya bukan "rubah".', c: 'Kami **mengubah** jadwal piket.' }] },
        { jenis: 'lengkapi', id: 'uji', judul: 'Pilih kata yang baku', petunjuk: 'Ketuk kata yang tepat untuk setiap kalimat.', isi: [
          { a: 'Para siswa', z: 'dengan tertib di depan kantin.', o: ['mengantri', 'mengantre', 'ngantri'], k: 1, b: 'Kata dasarnya "antre".' },
          { a: '', z: 'duduk di kursi yang tersedia.', o: ['Silakan', 'Silahkan', 'Silaken'], k: 0, b: 'Kata dasarnya "sila", lalu mendapat akhiran -kan.' },
          { a: 'Ujian', z: 'dilaksanakan di laboratorium.', o: ['praktek', 'praktec', 'praktik'], k: 2, b: 'Bentuk bakunya "praktik".' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Pengumuman Kegiatan Kelas', sumber: 'Teks disusun untuk CENDEKIA. Beberapa kata sengaja ditulis tidak baku', isi: [
          '(1) Pengurus kelas akan mengadakan kunjungan ke museum pada bulan November.',
          '(2) Setiap siswa wajib meminta ijin kepada orang tua.',
          '(3) Kegiatan ini bertujuan menambah pengetahuan tentang kehidupan pada zaman dahulu.',
          '(4) Siswa diminta datang tepat waktu agar jadwal tidak berubah.',
          '(5) Selama di museum, siswa harus mengikuti nasehat pemandu.',
          '(6) Siswa boleh mengambil foto, tetapi tidak boleh menyentuh obyek pameran.',
          '(7) Setelah kunjungan, setiap kelompok menulis analisa singkat.',
          '(8) Silakan hubungi ketua kelas apabila ada pertanyaan.'] } },
        soal: [
          q('a', 'K1', 'pg', 'Kalimat mana yang seluruh katanya baku?', ['Kalimat (2)', 'Kalimat (3)', 'Kalimat (5)', 'Kalimat (7)'], [1], ['Kata "ijin" seharusnya "izin".', 'Semua katanya baku, termasuk "zaman".', 'Kata "nasehat" seharusnya "nasihat".', 'Kata "analisa" seharusnya "analisis".'], 'Periksa kata serapan dalam setiap kalimat.', 'cara'),
          q('a', 'K1', 'isian', 'Apa bentuk baku kata "obyek" dalam kalimat (6)?', null, ['objek'], ['Kata ini ditulis dengan huruf j, sama seperti "subjek".'], 'Ingat pola huruf yang sering tertukar.', 'cara'),
          q('a', 'K1', 'jodoh', 'Jodohkan setiap kata tidak baku dengan bentuk bakunya!', ['analisis', 'izin', 'aktivitas', 'nasihat'], [1, 3, 0, 2], ['Bentuk bakunya memakai huruf z.', 'Bentuk bakunya memakai huruf i.', 'Bentuk bakunya berakhir dengan -is.', 'Bentuk bakunya memakai huruf v.'], 'Ucapkan perlahan, lalu ingat polanya.', 'cara', { kiri: ['ijin', 'nasehat', 'analisa', 'aktifitas'] }),
          q('a', 'K1', 'pgk', 'Pasangan kata mana saja yang keduanya baku? Pilihlah semua jawaban yang benar!', ['risiko dan jadwal', 'apotik dan kwitansi', 'napas dan karier', 'sistim dan teknik'], [0, 2], ['Keduanya sesuai dengan KBBI.', 'Bentuk bakunya "apotek" dan "kuitansi".', 'Keduanya sesuai dengan KBBI.', '"Teknik" baku, tetapi "sistim" seharusnya "sistem".'], 'Kedua kata dalam pasangan harus baku.', 'pengertian'),
          q('a', 'K1', 'pg', 'Perbaikan apa yang tepat untuk kalimat (5)?', ['Mengganti "nasehat" menjadi "nasihat"', 'Mengganti "museum" menjadi "musium"', 'Mengganti "mengikuti" menjadi "ngikuti"', 'Mengganti "pemandu" menjadi "pemandhu"'], [0], ['Bentuk bakunya memang "nasihat".', '"Museum" sudah baku, sedangkan "musium" tidak baku.', '"Ngikuti" adalah bentuk percakapan.', '"Pemandu" sudah baku.'], 'Temukan dulu kata yang tidak baku.', 'pengertian'),
          q('a', 'K1', 'kategori', 'Tentukan Tepat atau Tidak tepat pemakaian kata dalam setiap kalimat resmi berikut!', ['Sekolah mengubah jam masuk mulai Senin.', 'Panitia akan merubah susunan acara.', 'Peserta sekadar mengisi daftar hadir.'], [0, 1, 0], ['Tepat. Kata dasarnya "ubah".', 'Tidak tepat. Bentuk bakunya "mengubah".', 'Tepat. Bentuk "sekedar" tidak baku.'], 'Tentukan kata dasar setiap kata kerja.', 'cara', TEPAT),
          q('a', 'K1', 'pg', 'Mengapa pengumuman resmi sebaiknya memakai kata baku?', ['Agar kalimatnya menjadi lebih panjang', 'Agar pembacanya merasa lebih segan', 'Agar tulisannya terlihat lebih rumit', 'Agar isinya dipahami dengan seragam'], [3], ['Kata baku tidak membuat kalimat menjadi panjang.', 'Tujuan pengumuman adalah memberi informasi.', 'Tulisan yang baik justru mudah dipahami.', 'Kata baku membuat semua orang memahami bentuk yang sama.'], 'Ingat kapan kata baku dipakai.', 'pengertian'),
          q('a', 'K1', 'pgk', 'Situasi apa saja yang memerlukan kata baku? Pilihlah semua jawaban yang benar!', ['Mengobrol dengan teman', 'Menulis surat untuk sekolah', 'Mengirim pesan kepada adik', 'Menyusun laporan kegiatan'], [1, 3], ['Obrolan santai boleh memakai kata tidak baku.', 'Surat untuk sekolah termasuk situasi resmi.', 'Pesan kepada adik termasuk situasi santai.', 'Laporan termasuk tulisan resmi.'], 'Pisahkan situasi resmi dan situasi santai.', 'pengertian')] }]
  });

  MATERI.push({
    id: 'eja', grup: 'umum', judul: 'Ejaan dan Tanda Baca',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Ejaan dan Tanda Baca', blok: [
        { jenis: 'teks', isi: 'Bandingkan "Ayo makan, Nenek!" dengan "Ayo makan Nenek!" Satu tanda koma mengubah ajakan menjadi kalimat yang menyeramkan. Tanda baca kecil dapat mengubah makna.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['memakai huruf kapital dengan benar,', 'menempatkan titik, koma, dan tanda petik,', 'membedakan "di" yang dipisah dan yang digabung.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu ejaan?', blok: [
        { jenis: 'teks', isi: 'Ejaan adalah **aturan menulis** huruf, kata, dan tanda baca. Aturan yang berlaku sekarang adalah **Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V**, yang ditetapkan pada tahun 2022.' },
        { jenis: 'sortir', id: 'di', judul: '"Di" dipisah atau digabung?', petunjuk: 'Kata "di" dipisah jika menunjukkan tempat atau waktu. Awalan "di-" digabung jika membentuk kata kerja.', pilihan: ['Dipisah', 'Digabung'], isi: [
          { t: 'di + rumah', k: 0, b: 'Rumah adalah tempat, jadi ditulis "di rumah".' },
          { t: 'di + tulis', k: 1, b: 'Tulis adalah kata kerja, jadi ditulis "ditulis".' },
          { t: 'di + atas', k: 0, b: 'Atas menunjukkan letak, jadi ditulis "di atas".' },
          { t: 'di + baca', k: 1, b: 'Baca adalah kata kerja, jadi ditulis "dibaca".' }] },
        { jenis: 'banding', judul: 'Cara cepat memeriksa', isi: [
          { n: 'di (kata depan)', d: 'Bisa diganti dengan **dari** atau **ke**.', c: 'di pasar, ke pasar, dari pasar' },
          { n: 'di- (awalan)', d: 'Bisa diganti dengan awalan **me-**.', c: 'dibeli, membeli' }] }] },
      { id: 'cara', nama: 'Aturan', judul: 'Aturan yang sering dipakai', blok: [
        { jenis: 'kartu', id: 'aturan', petunjuk: 'Ketuk setiap kartu untuk melihat aturan dan contohnya.', isi: [
          { n: 'Huruf kapital', d: 'Dipakai di awal kalimat, nama orang, nama tempat, nama hari, dan nama bulan.', c: '**R**ani pindah ke **S**urabaya pada bulan **M**ei.' },
          { n: 'Koma dalam perincian', d: 'Dipakai untuk memisahkan tiga hal atau lebih, termasuk sebelum kata *dan*.', c: 'Ibu membeli telur, gula, dan tepung.' },
          { n: 'Koma sebelum tetapi', d: 'Dipakai sebelum *tetapi, sedangkan,* dan *melainkan* dalam kalimat majemuk setara.', c: 'Rumahnya kecil, tetapi nyaman.' },
          { n: 'Koma setelah penghubung', d: 'Dipakai setelah *Oleh karena itu, Namun, Jadi,* dan *Selain itu* di awal kalimat.', c: 'Oleh karena itu, kita perlu berhemat.' },
          { n: 'Tanda petik', d: 'Mengapit petikan langsung. Tanda baca akhir petikan ditulis sebelum petik penutup.', c: '"Saya sudah selesai," kata Tono.' },
          { n: 'Kata sapaan', d: 'Diberi koma. Huruf awalnya kapital jika menyapa orang, seperti *Bu, Kak,* atau *Nenek*.', c: 'Selamat pagi, **B**u!' }] },
        { jenis: 'lengkapi', id: 'uji', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih penulisan yang tepat.', isi: [
          { a: 'Buku itu tertinggal', z: 'meja guru.', o: ['di atas', 'diatas', 'di-atas'], k: 0, b: '"Di atas" menunjukkan letak, jadi dipisah.' },
          { a: 'Ia ingin', z: 'waktunya tidak cukup.', o: ['ikut tetapi', 'ikut, tetapi', 'ikut. tetapi'], k: 1, b: 'Koma dipakai sebelum kata "tetapi".' },
          { a: 'Kami berlibur ke', z: 'pada hari Minggu.', o: ['danau toba', 'Danau toba', 'Danau Toba'], k: 2, b: 'Nama tempat ditulis dengan huruf kapital pada setiap unsurnya.' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Catatan Perjalanan Fajar', sumber: 'Teks disusun untuk CENDEKIA. Beberapa ejaan sengaja ditulis keliru', isi: [
          '(1) Pada hari Sabtu, Fajar berkunjung ke rumah kakeknya di yogyakarta.',
          '(2) Rumah itu kecil tetapi halamannya sangat luas.',
          '(3) Di halaman tumbuh pohon mangga, jambu, dan rambutan.',
          '(4) Buah mangga yang matang sudah di petik oleh Kakek.',
          '(5) "Ambillah yang paling besar," kata Kakek sambil tersenyum.',
          '(6) Fajar memilih satu mangga lalu mencucinya didapur.',
          '(7) Oleh karena itu tangannya basah dan lengket.',
          '(8) Sore harinya, mereka duduk di teras sambil bercerita.'] } },
        soal: [
          q('a', 'K2', 'pg', 'Perbaikan apa yang tepat untuk kalimat (1)?', ['Mengganti "Sabtu" menjadi "sabtu"', 'Mengganti "kakeknya" menjadi "Kakeknya"', 'Mengganti "yogyakarta" menjadi "Yogyakarta"', 'Menghapus koma setelah kata "Sabtu"'], [2], ['Nama hari memang ditulis dengan huruf kapital.', '"Kakeknya" bukan sapaan, jadi huruf kecil sudah tepat.', 'Nama kota ditulis dengan huruf kapital.', 'Koma setelah keterangan waktu di awal kalimat boleh dipakai.'], 'Cari nama tempat, hari, dan orang.', 'cara'),
          q('a', 'K2', 'pg', 'Di mana koma perlu ditambahkan dalam kalimat (2)?', ['Sebelum kata "tetapi"', 'Sebelum kata "kecil"', 'Setelah kata "sangat"', 'Setelah kata "itu"'], [0], ['Koma dipakai sebelum "tetapi" dalam kalimat majemuk setara.', '"Rumah itu kecil" tidak boleh dipisah koma.', '"Sangat luas" adalah satu kesatuan.', 'Subjek dan predikat tidak dipisah koma.'], 'Cari kata penghubung pertentangan.', 'cara'),
          q('a', 'K2', 'kategori', 'Tentukan Tepat atau Tidak tepat penulisan "di" dalam setiap kalimat!', ['"di halaman" dalam kalimat (3)', '"di petik" dalam kalimat (4)', '"didapur" dalam kalimat (6)'], [0, 1, 1], ['Tepat. Halaman adalah tempat, jadi dipisah.', 'Tidak tepat. Petik adalah kata kerja, jadi ditulis "dipetik".', 'Tidak tepat. Dapur adalah tempat, jadi ditulis "di dapur".'], 'Tentukan apakah kata setelah "di" adalah tempat atau kata kerja.', 'pengertian', TEPAT),
          q('a', 'K2', 'pgk', 'Kalimat mana saja yang ejaannya sudah tepat? Pilihlah semua jawaban yang benar!', ['Kalimat (3)', 'Kalimat (4)', 'Kalimat (5)', 'Kalimat (7)'], [0, 2], ['Perincian sudah dipisah koma, termasuk sebelum "dan".', '"Di petik" seharusnya "dipetik".', 'Tanda petik dan koma sudah ditempatkan dengan benar.', 'Koma diperlukan setelah "Oleh karena itu".'], 'Periksa kata "di", koma, dan huruf kapital satu per satu.', 'cara'),
          q('a', 'K2', 'pg', 'Penulisan mana yang tepat untuk kalimat (7)?', ['Oleh karena, itu tangannya basah dan lengket.', 'Oleh karena itu, tangannya basah dan lengket.', 'Oleh, karena itu tangannya basah dan lengket.', 'Oleh karena itu tangannya, basah dan lengket.'], [1], ['Koma tidak boleh memisahkan "oleh karena" dan "itu".', 'Koma ditempatkan setelah ungkapan penghubung "Oleh karena itu".', 'Koma tidak boleh ditempatkan setelah "oleh".', 'Koma tidak boleh memisahkan subjek dan predikat.'], 'Ungkapan penghubung harus tetap utuh.', 'cara'),
          q('a', 'K2', 'isian', 'Tulislah bentuk yang benar dari "di petik" dalam kalimat (4)!', null, ['dipetik'], ['Awalan "di-" digabung dengan kata kerja "petik".'], 'Coba ganti dengan awalan me-: memetik.', 'pengertian'),
          q('a', 'K2', 'pg', 'Kalimat sapaan mana yang ditulis dengan tepat?', ['"Terima kasih kakek!" seru Fajar.', '"Terima kasih, kakek!" seru Fajar.', '"Terima kasih Kakek"! seru Fajar.', '"Terima kasih, Kakek!" seru Fajar.'], [3], ['Koma sebelum sapaan belum ada dan huruf k harus kapital.', 'Komanya benar, tetapi sapaan harus diawali huruf kapital.', 'Koma belum ada dan tanda seru harus sebelum petik penutup.', 'Koma, huruf kapital, dan tanda serunya sudah benar.'], 'Periksa koma, huruf kapital, dan letak tanda seru.', 'cara'),
          q('a', 'K2', 'pg', 'Apa fungsi tanda petik dalam kalimat (5)?', ['Mengapit judul buku', 'Mengapit petikan langsung', 'Mengapit istilah asing', 'Mengapit keterangan tempat'], [1], ['Kalimat itu tidak menyebut judul buku.', 'Bagian dalam tanda petik adalah ucapan Kakek.', 'Tidak ada istilah asing dalam kalimat itu.', 'Keterangan tempat tidak memerlukan tanda petik.'], 'Tentukan siapa yang berbicara.', 'cara')] }]
  });

  MATERI.push({
    id: 'efe', grup: 'umum', judul: 'Kalimat Efektif',
    langkah: [
      { id: 'mulai', nama: 'Mulai', sampul: true, judul: 'Kalimat Efektif', blok: [
        { jenis: 'teks', isi: '"Para siswa-siswa diminta untuk naik ke atas panggung." Kalimat ini terdengar biasa, tetapi ada kata yang berulang makna. Cukup tulis, "Para siswa diminta naik ke panggung." Lebih singkat, dan maknanya tetap sama. Itulah **kalimat efektif**.' },
        { jenis: 'daftar', judul: 'Setelah belajar, kamu dapat', isi: ['mengenali kalimat yang boros kata,', 'menemukan subjek dan predikat,', 'memperbaiki kalimat agar jelas dan ringkas.'] }] },
      { id: 'pengertian', nama: 'Pengertian', judul: 'Apa itu kalimat efektif?', blok: [
        { jenis: 'teks', isi: 'Kalimat efektif adalah kalimat yang menyampaikan maksud penulis dengan **tepat, jelas, dan ringkas**. Pembaca memahaminya seperti yang dimaksudkan penulis.\n\nKalimat efektif tidak selalu pendek. Yang penting, setiap katanya **diperlukan**.' },
        { jenis: 'sortir', id: 'efektif', judul: 'Efektif atau boros?', petunjuk: 'Cari kata yang maknanya berulang.', pilihan: ['Efektif', 'Boros'], isi: [
          { t: 'Banyak anak bermain di lapangan.', k: 0, b: 'Tidak ada kata yang berulang makna.' },
          { t: 'Banyak anak-anak bermain di lapangan.', k: 1, b: '"Banyak" dan "anak-anak" sama-sama menyatakan jamak. Pilih salah satu.' },
          { t: 'Ia turun ke bawah untuk mengambil air.', k: 1, b: 'Turun sudah pasti ke bawah.' },
          { t: 'Hujan turun sejak pagi.', k: 0, b: 'Subjek dan predikatnya jelas, tanpa kata berlebih.' }] },
        { jenis: 'banding', judul: 'Sebelum dan sesudah', isi: [
          { n: 'Belum efektif', d: 'Tidak ada **subjek** karena didahului kata depan.', c: 'Bagi siswa yang terlambat harus melapor.' },
          { n: 'Efektif', d: 'Kata depan dihapus sehingga **subjeknya jelas**.', c: 'Siswa yang terlambat harus melapor.' }] }] },
      { id: 'cara', nama: 'Ciri', judul: 'Ciri kalimat efektif', blok: [
        { jenis: 'kartu', id: 'ciri', petunjuk: 'Ketuk setiap kartu untuk melihat ciri dan contohnya.', isi: [
          { n: 'Lengkap', d: 'Memiliki subjek dan predikat yang jelas.', c: '**Kami** (subjek) **menanam** (predikat) bunga.' },
          { n: 'Hemat', d: 'Tidak memakai kata yang bermakna sama. Contohnya *adalah merupakan* dan *agar supaya*.', c: 'Ia belajar **agar** lulus.' },
          { n: 'Sejajar', d: 'Bentuk kata dalam perincian harus sama.', c: 'Tugasnya **menyapu**, **mengepel**, dan **merapikan** meja.' },
          { n: 'Masuk akal', d: 'Isi kalimat dapat diterima nalar.', c: '"Waktu dan tempat kami persilakan" kurang logis. Yang benar, **Bapak Kepala Sekolah kami persilakan**.' }] },
        { jenis: 'lengkapi', id: 'uji', judul: 'Lengkapi kalimatnya', petunjuk: 'Pilih bagian yang membuat kalimatnya efektif.', isi: [
          { a: 'Kegiatan itu bertujuan', z: 'dan mempererat persahabatan.', o: ['melatih kerja sama', 'pelatihan kerja sama', 'terlatih kerja sama'], k: 0, b: '"Melatih" sejajar dengan "mempererat".' },
          { a: 'Buku', z: 'jendela ilmu.', o: ['adalah merupakan', 'yaitu adalah', 'adalah'], k: 2, b: 'Cukup satu kata, karena "adalah" dan "merupakan" bermakna mirip.' },
          { a: '', z: 'membahas cara merawat gigi.', o: ['Di dalam buku ini', 'Buku ini', 'Dalam buku ini'], k: 1, b: 'Kata depan "di dalam" membuat subjeknya hilang.' }] }] },
      { id: 'latihan', nama: 'Latihan', judul: 'Latihan 8 soal', latihan: true, versi: 1,
        stimulus: { a: { judul: 'Laporan Kerja Bakti', sumber: 'Teks disusun untuk CENDEKIA. Beberapa kalimat sengaja dibuat tidak efektif', isi: [
          '(1) Kelas VIII A mengadakan kerja bakti pada hari Jumat.',
          '(2) Semua siswa-siswa membawa alat kebersihan dari rumah.',
          '(3) Kegiatan itu dimulai pada pukul tujuh pagi.',
          '(4) Bagi kelompok pertama membersihkan halaman depan.',
          '(5) Kelompok kedua bertugas menyapu lantai, membersihkan jendela, dan penataan buku.',
          '(6) Sampah dikumpulkan agar supaya mudah diangkut.',
          '(7) Setelah selesai, para siswa beristirahat di teras.',
          '(8) Wali kelas memuji kerja sama mereka.'] } },
        soal: [
          q('a', 'K3', 'pg', 'Mengapa kalimat (2) tidak efektif?', ['Kalimatnya tidak memiliki predikat.', 'Bentuk jamaknya ditulis berulang.', 'Urutan katanya tidak masuk akal.', 'Subjeknya didahului kata depan.'], [1], ['Predikatnya ada, yaitu "membawa".', '"Semua" dan "siswa-siswa" sama-sama menyatakan jamak.', 'Urutan katanya sudah wajar.', 'Tidak ada kata depan sebelum subjek.'], 'Cari dua kata yang sama-sama berarti banyak.', 'pengertian'),
          q('a', 'K3', 'pg', 'Perbaikan mana yang tepat untuk kalimat (4)?', ['Kelompok pertama membersihkan halaman depan.', 'Bagi kelompok pertama halaman depan dibersihkan.', 'Untuk kelompok pertama membersihkan halaman depan.', 'Kepada kelompok pertama membersihkan halaman depan.'], [0], ['Kata "Bagi" dihapus sehingga subjeknya jelas.', 'Kata "Bagi" masih membuat kalimatnya kurang jelas.', 'Kata "Untuk" membuat subjeknya hilang.', 'Kata "Kepada" membuat subjeknya hilang.'], 'Hapus kata depan sebelum subjek.', 'pengertian'),
          q('a', 'K3', 'pg', 'Kata "penataan buku" dalam kalimat (5) sebaiknya diganti dengan ....', ['tertata buku', 'tataan buku', 'buku ditata', 'menata buku'], [3], ['"Tertata" tidak sejajar dengan "menyapu".', '"Tataan" bukan kata kerja.', 'Bentuk pasif tidak sejajar dengan "menyapu".', '"Menata" sejajar dengan "menyapu" dan "membersihkan".'], 'Samakan bentuk kata dalam perincian.', 'cara'),
          q('a', 'K3', 'pgk', 'Kalimat mana saja yang sudah efektif? Pilihlah semua jawaban yang benar!', ['Kalimat (1)', 'Kalimat (2)', 'Kalimat (6)', 'Kalimat (8)'], [0, 3], ['Subjek dan predikatnya jelas, tanpa kata berlebih.', '"Semua siswa-siswa" menyatakan jamak dua kali.', '"Agar" dan "supaya" bermakna sama.', 'Kalimat ini lengkap dan ringkas.'], 'Periksa kelengkapan dan kehematan setiap kalimat.', 'cara'),
          q('a', 'K3', 'kategori', 'Tentukan Tepat atau Tidak tepat perbaikan untuk setiap kalimat!', ['Kalimat (2): Semua siswa membawa alat kebersihan dari rumah.', 'Kalimat (6): Sampah dikumpulkan agar mudah diangkut.', 'Kalimat (7): Setelah selesai, para siswa-siswa beristirahat di teras.'], [0, 0, 1], ['Tepat. Bentuk jamaknya cukup satu.', 'Tepat. Salah satu dari "agar" dan "supaya" dihapus.', 'Tidak tepat. "Para" sudah menyatakan jamak, jadi kalimat aslinya lebih baik.'], 'Pastikan perbaikan tidak menambah kata yang berulang makna.', 'cara', TEPAT),
          q('a', 'K3', 'isian', 'Apa subjek dalam kalimat (8)?', null, ['wali kelas'], ['Subjek adalah pelaku yang melakukan tindakan "memuji".'], 'Tanyakan siapa yang memuji.', 'cara'),
          q('a', 'K3', 'jodoh', 'Jodohkan setiap frasa boros dengan bentuk hematnya!', ['naik', 'sangat bagus', 'adalah', 'para tamu'], [2, 0, 3, 1], ['"Adalah" dan "merupakan" cukup dipakai salah satu.', 'Naik sudah pasti ke atas.', '"Para" sudah menyatakan jamak.', '"Sangat" dan "sekali" cukup dipakai salah satu.'], 'Cari dua kata yang bermakna sama.', 'pengertian', { kiri: ['adalah merupakan', 'naik ke atas', 'para tamu-tamu', 'sangat bagus sekali'] }),
          q('a', 'K3', 'pg', 'Kalimat mana yang paling efektif untuk menutup laporan itu?', ['Demikian laporan ini kami sampaikan laporannya.', 'Kerja bakti itu membuat kelas kami lebih bersih.', 'Di dalam kerja bakti itu membuat kelas bersih.', 'Kerja bakti itu adalah merupakan sangat berguna.'], [1], ['Kata "laporan" diulang tanpa perlu.', 'Subjek, predikat, dan maksudnya jelas.', 'Kata depan "Di dalam" membuat subjeknya hilang.', '"Adalah merupakan" boros dan susunannya tidak tepat.'], 'Periksa subjek, lalu cari kata yang berlebih.', 'cara')] }]
  });
}
