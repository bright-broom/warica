import type { Content } from './types';

export const id: Content = {
  about: {
    title: 'WARICA | Patungan gratis, tanpa iklan dan tanpa pendaftaran',
    description:
      'Kenali WARICA, aplikasi yang menunjukkan siapa berutang kepada siapa setelah liburan atau makan malam. Bagi rata, menurut rasio, atau menurut jumlah, tandai yang sudah lunas, dan bagikan hasilnya lewat tautan.',
    heading: 'Siapa berutang kepada siapa, dan berapa?',
    lead: 'Cukup catat siapa yang membayar, lalu lunasi semuanya sekaligus di akhir. Aplikasi patungan gratis, tanpa iklan dan tanpa akun.',
    start: 'Gunakan di browser',
    screenResult: 'Hasil pelunasan yang menunjukkan dengan panah siapa membayar siapa dan berapa',
    screenPayment: 'Pengeluaran yang dibagi ke beberapa orang menurut rasio',
    featuresTitle: 'Yang bisa dilakukan',
    features: {
      settle: {
        title: 'Transfer lebih sedikit',
        body: 'Meski semua orang pernah membayar, selisihnya diperhitungkan. Transfer tidak pernah lebih dari jumlah orang dikurangi satu.',
      },
      fair: {
        title: 'Adil untuk semua',
        body: 'Kecualikan yang tidak minum, biarkan seseorang membayar lebih, atau tentukan jumlah pasti. Pilih untuk setiap pengeluaran.',
      },
      exact: {
        title: 'Total yang cocok',
        body: 'Sisa dibagi sampai satuan terakhir, dan Anda dapat memeriksa bagian setiap orang.',
      },
      link: {
        title: 'Catat bersama, tanpa aplikasi',
        body: 'Kirim tautan dan semua orang bisa menambahkan pengeluaran di browser. Anda juga bisa membagikan hasilnya saja.',
      },
      paid: {
        title: 'Pantau yang sudah lunas',
        body: 'Tandai transfer yang sudah dibayar. Transfer orang lain tidak berubah.',
      },
      abroad: {
        title: 'Bisa dipakai di mana saja',
        body: 'Pilih dari lebih dari 60 mata uang untuk setiap acara. Mencatat dan menghitung bisa tanpa koneksi. Pengeluaran dalam mata uang lain bisa dikonversi dengan kurs yang Anda masukkan.',
      },
    },
    stepsTitle: 'Tiga langkah',
    steps: {
      members: 'Tambahkan nama semua orang',
      payments: 'Catat setiap pengeluaran saat terjadi',
      send: 'Lihat hasilnya dan kirim ke teman',
    },
    privacyTitle: 'Di perangkat Anda sampai dibagikan',
    privacyBody:
      'Nama dan jumlah uang tidak dikirim ke server WARICA sampai Anda memakai “Catat bersama”. Acara tersebut disimpan terenkripsi sehingga kami tidak dapat membacanya, dan dihapus 90 hari setelah perubahan terakhir.',
    endTitle: 'Coba untuk tagihan berikutnya',
  },
  support: {
    title: 'Tanya jawab dan bantuan | WARICA',
    description:
      'Jawaban tentang cara memakai WARICA, tempat data disimpan, tautan berbagi, mata uang, dan cara menghubungi kami.',
    questions: {
      price: {
        q: 'Apakah berbayar atau perlu akun?',
        a: 'Tidak keduanya. Tidak ada iklan atau pembelian dalam aplikasi juga.',
      },
      friends: {
        q: 'Apakah teman saya perlu aplikasinya?',
        a: 'Tidak. Kirim tautan dari “Catat bersama” dan mereka bisa menambahkan pengeluaran di browser. Satu orang juga bisa mencatat semuanya lalu mengirim hasilnya sebagai teks atau tautan.',
      },
      link: {
        q: 'Apa isi tautan berbagi?',
        a: 'Nama acara, total, jumlah orang dan pengeluaran, serta siapa berutang kepada siapa. Rincian setiap pengeluaran tidak disertakan. Siapa pun yang punya tautan dapat melihatnya, jadi berhati-hatilah saat mengirimnya. Isinya ada di dalam tautan dan tidak dikirim ke server WARICA saat dibuka.',
      },
      data: {
        q: 'Di mana data saya disimpan?',
        a: 'Di perangkat Anda. Hanya acara yang memakai “Catat bersama” yang juga disimpan terenkripsi di server kami dan dijaga tetap sama di perangkat yang bergabung. Data dihapus dari server 90 hari setelah perubahan terakhir atau saat Anda mengakhiri berbagi untuk semua.',
      },
      split: {
        q: 'Bisakah satu orang membayar lebih dari yang lain?',
        a: 'Bisa. Di “Cara membagi”, pilih rasio atau tentukan jumlah. Saat menentukan jumlah, yang dikosongkan membagi rata sisanya.',
      },
      currency: {
        q: 'Bisakah saya memakai mata uang lain?',
        a: 'Anda dapat memilih satu mata uang per acara. Pilih di layar Anggota sebelum mencatat pengeluaran. Pengeluaran dalam mata uang lain bisa dikonversi dengan kurs yang Anda masukkan.',
      },
      next: {
        q: 'Bagaimana memakainya untuk pertemuan berikutnya?',
        a: 'Buka “Acara” di bagian atas dan pilih “Mulai dengan orang yang sama”. Acara saat ini tetap ada di daftar. Panah melingkar di atas hanya mengosongkan pengeluaran acara saat ini.',
      },
      send: {
        q: 'Bisakah saya mengirim uang dari aplikasi?',
        a: 'WARICA tidak memindahkan uang. Kirim sendiri lewat aplikasi pembayaran atau transfer bank. Untuk acara dalam yen Jepang, Anda dapat melampirkan tautan permintaan PayPay pada hasilnya.',
      },
    },
    contact: 'Kontak',
    contactBody:
      'Laporkan masalah atau ide di GitHub Issues. Tempat itu terbuka untuk umum, jadi jangan sertakan data pribadi seperti nama atau jumlah.',
    contactLink: 'Buka GitHub Issues',
  },
  privacy: {
    title: 'Kebijakan privasi | WARICA',
    lead: 'WARICA berfungsi tanpa akun. Isian Anda disimpan di perangkat Anda. Hanya acara yang memakai “Catat bersama” yang disimpan di server kami, dalam bentuk terenkripsi.',
    heading: 'Cara data ditangani',
    sections: {
      collect: {
        title: '1. Data yang kami kumpulkan',
        body: 'Aplikasi tidak memerlukan akun atau login dan tidak mengumpulkan alamat email, lokasi, pengenal iklan, atau log penggunaan. Saat Anda memakai “Catat bersama”, kami menyimpan konten yang dijelaskan di poin 2 dalam bentuk terenkripsi. Kunci enkripsi hanya ada di tautan undangan dan tidak pernah dikirim ke server, sehingga pengembang tidak dapat membaca kontennya.',
      },
      storage: {
        title: '2. Tempat data disimpan',
        body: 'Nama acara dan anggota, pengeluaran, serta tautan PayPay disimpan di perangkat Anda. Hanya untuk acara yang memakai “Catat bersama”, nama acara, nama anggota, mata uang, pengeluaran, dan pembayaran yang sudah selesai dienkripsi dan disimpan di server Cloudflare, Inc. (tautan PayPay tidak termasuk). Siapa pun yang memiliki tautan undangan dapat melihat dan mengubahnya. Alamat IP Anda, yang sampai ke server pada setiap koneksi, hanya digunakan untuk mencegah penyalahgunaan dan tidak disimpan oleh WARICA.',
      },
      external: {
        title: '3. Layanan lain',
        body: 'Tautan berbagi berisi nama acara, total, jumlah orang dan pengeluaran, serta siapa berutang kepada siapa. Isinya berada setelah “#” pada tautan dan tidak dikirim ke server kami saat dibuka. Siapa pun yang punya tautan dapat melihatnya. Membagikan hasil atau membuka tautan PayPay membawa Anda ke menu berbagi perangkat, aplikasi lain, atau browser hanya saat Anda mengetuknya. Layanan tersebut mengikuti kebijakan privasinya sendiri.',
      },
      remove: {
        title: '4. Menghapus data',
        body: 'Anda dapat menghapus semua yang tersimpan di perangkat kapan saja dengan mengosongkannya di aplikasi atau mencopot aplikasi. Konten di server langsung dihapus saat Anda memilih “Akhiri untuk semua”, atau jika tidak, 90 hari setelah perubahan terakhir. Mencopot aplikasi tidak langsung menghapusnya. Salinan yang sudah sampai di perangkat orang lain tetap ada di sana.',
      },
    },
  },
  guide: {
    step: 'Panduan',
    example: 'Contoh: {event} ({members})',
    paidBy: 'Dibayar oleh {name}',
    byAll: 'Dibagi ke semua orang',
    bySome: 'Dibagi ke {names}',
    transfers: 'Hasil: jumlah transfer: {count}',
    start: 'Bagi tagihan Anda',
  },
  guides: {
    ryokou: {
      title: 'Cara membagi biaya liburan saat semua orang pernah membayar',
      description:
        'Anda memesan hotel, teman membayar mobil. Cara melunasi biaya liburan sekaligus di akhir, dengan contoh perhitungan.',
      lead: 'Saat liburan, orang yang berbeda membayar hotel, transportasi, dan makanan. Daripada saling mengganti setiap kali, catat semuanya dan lunasi selisihnya sekali di akhir. Transfer dan hitungannya jadi lebih sedikit.',
      event: 'Liburan dua hari',
      people: {
        a: 'Sari',
        b: 'Budi',
        c: 'Andi',
        d: 'Dewi',
      },
      memos: {
        stay: 'Hotel',
        car: 'Sewa mobil',
        drinks: 'Minuman makan malam',
        lunch: 'Makan siang hari ke-2',
      },
      note: 'Dewi tidak minum, jadi tidak diikutkan dalam “Minuman makan malam”.',
      sections: {
        first: {
          title: 'Tiga langkah',
          body: '1. Saat seseorang membayar, catat siapa yang membayar, berapa, untuk apa, dan untuk siapa.\n2. Setelah liburan, kurangi yang dibayar setiap orang dengan bagiannya. Yang plus menerima uang; yang minus berutang.\n3. Yang minus membayar yang plus sampai semua menjadi nol. Dengan n orang, tidak pernah perlu lebih dari n − 1 transfer.',
        },
        second: {
          title: 'Menghindari perselisihan',
          body: 'Jangan ikutkan orang dalam pengeluaran yang tidak ia ikuti. Lebih pasti dilakukan saat mencatat daripada diperbaiki kemudian.\nSimpan struk sampai semuanya lunas agar jumlahnya mudah diperiksa.',
        },
      },
    },
    nomikai: {
      title: 'Cara membagi tagihan saat ada yang tidak minum',
      description:
        'Ada yang tidak minum dan ada yang datang terlambat. Cara membagi acara malam dengan adil dengan memisahkan makanan, minuman, dan tempat kedua.',
      lead: 'Bagi rata merugikan yang tidak minum atau datang terlambat. Pisahkan makanan dari minuman, dan tempat pertama dari tempat kedua, lalu bagi masing-masing hanya ke pesertanya. Jumlahnya jadi mudah dijelaskan.',
      event: 'Acara malam bersama',
      people: {
        a: 'Putri',
        b: 'Dewi',
        c: 'Budi',
        d: 'Rina',
      },
      memos: {
        food: 'Makanan di restoran',
        drinks: 'Minuman di restoran',
        second: 'Kafe kedua',
      },
      note: 'Dewi tidak minum, dan Rina bergabung di kafe kedua.',
      sections: {
        first: {
          title: 'Cara memisahkannya',
          body: 'Bagi makanan ke yang makan dan minuman ke yang minum. Meski tagihannya satu, mencatatnya sebagai dua pengeluaran memberi hasil yang sama.\nAnggap kafe kedua sebagai pengeluaran terpisah bagi yang ikut.',
        },
        second: {
          title: 'Memudahkan penyelenggara',
          body: 'Sampaikan cara membaginya sebelum tagihan datang, jadi tidak perlu menjelaskan nanti.\nKirim hasilnya di hari yang sama. Makin lama menunggu, makin sulit menagih.',
        },
      },
    },
    keisha: {
      title: 'Membagi tagihan menurut rasio saat ada yang membayar lebih',
      description:
        'Atasan membayar lebih banyak, orang baru lebih sedikit. Cara membagi tagihan menurut rasio, dengan contoh perhitungan.',
      lead: 'Saat penghasilan atau jabatan berbeda, rasio bisa terasa lebih adil daripada bagi rata. Sepakati rasionya dulu, dan aturan yang sama berlaku berapa pun totalnya.',
      event: 'Makan malam penyambutan',
      people: {
        a: 'Manajer',
        b: 'Senior',
        c: 'Rekan',
        d: 'Orang baru',
      },
      memos: {
        dinner: 'Makan malam',
      },
      note: 'Rasionya manajer 3, senior 2, rekan 2, orang baru 1. Senior yang membayar tagihannya.',
      sections: {
        first: {
          title: 'Menghitung menurut rasio',
          body: '1. Beri setiap orang satu angka. Jika ragu, pakai 2 untuk bagian biasa, 3 untuk yang lebih besar, dan 1 untuk yang lebih kecil.\n2. Bagi total dengan jumlah semua angka.\n3. Kalikan dengan angka setiap orang. Tentukan dulu siapa yang menanggung sisanya.',
        },
        second: {
          title: 'Atau tetapkan beberapa jumlah',
          body: 'Anda juga dapat menetapkan jumlah satu orang dan membagi rata sisanya. Kurangi total dengan jumlah tetap itu, lalu bagi dengan jumlah orang yang tersisa.\nDi WARICA, Anda dapat memilih salah satu cara untuk setiap pengeluaran.',
        },
      },
    },
    hasuu: {
      title: 'Cara membagi tagihan yang tidak habis dibagi',
      description:
        'Siapa yang membayar sisanya? Cara menangani jumlah yang tidak habis dibagi dan memeriksa bahwa totalnya benar.',
      lead: 'Bagi 10,00 untuk tiga orang, hasilnya 3,33 per orang dan sisa 0,01. Memang kecil, tetapi jika diabaikan totalnya tidak cocok lagi. Sepakati cara menanganinya dan Anda cukup menghitung sekali.',
      event: 'Kafe',
      people: {
        a: 'Sari',
        b: 'Budi',
        c: 'Andi',
      },
      memos: {
        cake: 'Kue',
      },
      note: 'Sisa diberikan sesuai urutan orang ditambahkan, jadi Sari membayar satu satuan lebih.',
      sections: {
        first: {
          title: 'Tiga cara umum',
          body: 'Disebar: sebagian orang membayar satu satuan lebih. Totalnya selalu cocok. Inilah cara WARICA.\nDitanggung pembayar: semua dibulatkan ke bawah, dan yang membayar menanggung sisanya.\nDibulatkan ke atas: lebih mudah saat mengumpulkan uang tunai. Sepakati dulu kelebihannya untuk apa.',
        },
        second: {
          title: 'Memeriksa hasil',
          body: 'Jumlahkan “dibayar dikurangi bagian” semua orang dan hasilnya selalu nol. Jika tidak, ada sisa yang terlewat.',
        },
      },
    },
  },
};
