'use strict';
const dimensions=[
{name:'AI, Computer Vision & Teknologi Gambar',short:'AI & teknologi gambar',reason:'tertarik mengajarkan komputer mengenali pola visual dan membuat sistem cerdas'},
{name:'NLP, Generative AI & Teknologi Bahasa',short:'AI bahasa & generatif',reason:'tertarik membuat teknologi yang memahami bahasa, percakapan, dan konten'},
{name:'Data Science, Data Engineering & Search',short:'Data & pencarian informasi',reason:'senang menemukan pola, mengelola informasi, dan mengubah data menjadi insight'},
{name:'Cybersecurity & Digital Forensics',short:'Keamanan siber & forensik',reason:'ingin memahami ancaman digital dan menjaga sistem serta bukti tetap aman'},
{name:'Networking, Cloud, IoT & Robotics',short:'Infrastruktur, cloud & IoT',reason:'suka menghubungkan perangkat, membangun infrastruktur, atau membuat sistem fisik yang pintar'},
{name:'Game, Multimedia, XR & UI/UX',short:'Media interaktif & desain',reason:'tertarik merancang pengalaman digital yang interaktif, visual, dan nyaman digunakan'},
{name:'Software Development, Testing & Rekayasa Sistem',short:'Pengembangan perangkat lunak',reason:'menikmati proses merancang, membangun, dan meningkatkan aplikasi'},
{name:'Analisis Bisnis, Produk & Project Management',short:'Produk, bisnis & manajemen',reason:'senang memahami kebutuhan orang, menyusun prioritas, dan mengarahkan kerja bersama'}];
const categories=['AI & Sains Data','Keamanan Siber & Forensik Digital','Jaringan, Cloud & IoT','Multimedia, Game & Media Interaktif','Rekayasa Perangkat Lunak & Produk Digital'];
const styles=[{key:'analisis',label:'Menganalisis'},{key:'desain',label:'Merancang'},{key:'bangun',label:'Membangun'},{key:'aman',label:'Mengamankan'},{key:'riset',label:'Meneliti'},{key:'pimpin',label:'Mengatur & memimpin'}];
const interestScenarios=[
['Tim kampus ingin mempermudah peminjaman ruang belajar. Bagian mana yang paling ingin kamu kerjakan?','peminjaman ruang belajar'],
['Organisasi mahasiswa sedang menyiapkan pendaftaran acara besar. Kamu memilih tugas untuk membantu tim. Apa yang kamu kerjakan?','pendaftaran acara mahasiswa'],
['Perpustakaan kampus ingin membuat layanan peminjaman lebih praktis. Bagian mana yang kamu pilih?','layanan peminjaman buku'],
['Kantin ingin mengurangi antrean saat jam makan siang. Apa bagian proyek yang paling ingin kamu tangani?','layanan antrean kantin'],
['Tim transportasi kampus ingin membantu mahasiswa menemukan perjalanan yang efisien. Kamu memilih bagian pekerjaan. Apa pilihanmu?','layanan transportasi kampus'],
['Sebuah komunitas ingin membuat ruang berbagi barang yang jarang dipakai. Bagian mana yang ingin kamu kerjakan?','layanan berbagi barang'],
['Klinik kampus sedang menata layanan konsultasi daring. Kamu bergabung sebagai anggota tim. Apa tugas pilihanmu?','layanan konsultasi klinik'],
['Laboratorium ingin mencatat peminjaman alat dengan lebih rapi. Bagian mana yang kamu pilih?','layanan peminjaman alat'],
['Panitia orientasi mahasiswa baru membuat pusat informasi digital. Apa yang paling ingin kamu kerjakan?','pusat informasi orientasi'],
['Koperasi mahasiswa ingin membuka katalog produk secara daring. Kamu memilih tugas dalam proyek. Apa pilihanmu?','katalog koperasi mahasiswa'],
['Tim kampus membuat peta digital untuk menemukan fasilitas umum. Bagian mana yang paling ingin kamu tangani?','peta fasilitas kampus'],
['Sebuah organisasi ingin mengelola donasi dan laporan kegiatannya secara transparan. Apa tugas pilihanmu?','layanan donasi organisasi'],
['Pusat karier membuat situs untuk mempertemukan mahasiswa dan lowongan magang. Bagian mana yang kamu pilih?','layanan informasi magang'],
['Tim kebun kampus memasang alat pemantau kondisi tanaman. Apa bagian proyek yang paling ingin kamu kerjakan?','pemantauan tanaman kampus'],
['Museum lokal ingin membuat kunjungan yang lebih menarik bagi anak muda. Kamu bergabung dalam tim digital. Apa pilihanmu?','pengalaman digital museum'],
['Sebuah usaha kecil ingin memahami tanggapan pelanggan terhadap produk barunya. Tugas mana yang kamu pilih?','layanan pelanggan usaha kecil'],
['Tim acara musik ingin membuat situs jadwal dan tiket yang praktis. Bagian mana yang ingin kamu tangani?','layanan tiket acara musik'],
['Pengelola gedung ingin menghemat listrik dengan bantuan sensor. Kamu memilih bagian yang akan dikerjakan. Apa pilihanmu?','pengaturan listrik gedung'],
['Dosen ingin membuat ruang belajar daring yang lebih membantu mahasiswa. Apa bagian yang paling ingin kamu kerjakan?','ruang belajar daring'],
['Tim keamanan kampus ingin memperbaiki sistem pelaporan kejadian. Bagian mana yang kamu pilih?','layanan laporan keamanan'],
['Sebuah toko lokal ingin menerima pesanan melalui aplikasi. Kamu bergabung dalam tim pengembang. Apa tugas pilihanmu?','layanan pemesanan toko'],
['Komunitas olahraga ingin mengatur jadwal latihan dan penggunaan lapangan. Bagian mana yang ingin kamu kerjakan?','layanan jadwal olahraga'],
['Tim lingkungan kampus ingin mengurangi sampah dan memantau hasilnya. Apa bagian proyek yang kamu pilih?','program pengurangan sampah'],
['Penyelenggara seminar ingin mengirim informasi yang sesuai kepada peserta. Tugas mana yang paling kamu pilih?','layanan informasi seminar'],
['Kampus ingin menyediakan antrean bantuan administrasi secara daring. Bagian mana yang ingin kamu tangani?','layanan bantuan administrasi'],
['Sebuah tim membuat aplikasi untuk membantu mahasiswa mengatur pengeluaran. Apa pekerjaan pilihanmu?','aplikasi pengelolaan pengeluaran'],
['Pengelola asrama ingin memudahkan penghuni melaporkan fasilitas yang rusak. Bagian mana yang ingin kamu kerjakan?','layanan laporan fasilitas asrama'],
['Tim kampus menyusun program pendampingan belajar antarmahasiswa. Apa tugas yang paling ingin kamu tangani?','layanan pendampingan belajar'],
['Sebuah toko buku ingin memberi rekomendasi bacaan yang sesuai untuk pelanggan. Kamu memilih peran dalam proyek. Apa pilihanmu?','layanan rekomendasi bacaan'],
['Tim kota membuat informasi digital tentang rute wisata yang ramah pejalan kaki. Bagian mana yang kamu pilih?','layanan rute wisata'],
['Penyelenggara lomba mahasiswa ingin menyederhanakan pengumpulan karya. Apa bagian proyek yang paling ingin kamu kerjakan?','layanan pengumpulan karya lomba'],
['Sebuah organisasi relawan ingin mengatur jadwal dan kebutuhan kegiatan lapangan. Tugas mana yang kamu pilih?','layanan kegiatan relawan'],
['Tim kampus membuat sistem pemesanan makanan untuk acara. Bagian mana yang ingin kamu tangani?','layanan pemesanan konsumsi acara'],
['Pusat bahasa ingin menyediakan latihan mandiri yang bisa diakses lewat ponsel. Apa pilihan pekerjaanmu?','layanan latihan bahasa'],
['Tim fasilitas kampus ingin memantau kondisi ruang kelas dari jarak jauh. Bagian mana yang paling ingin kamu kerjakan?','pemantauan ruang kelas'],
['Sebuah bisnis lokal ingin membuka layanan berlangganan produk. Kamu diminta memilih bagian proyek. Apa pilihanmu?','layanan berlangganan produk'],
['Panitia pameran ingin membantu pengunjung menjelajahi stan dan jadwal acara. Apa tugas pilihanmu?','layanan pameran kampus'],
['Kampus ingin membuat layanan pengajuan surat yang lebih mudah diikuti. Bagian mana yang kamu pilih?','layanan pengajuan surat'],
['Komunitas mahasiswa ingin membuat ruang diskusi untuk berbagi materi kuliah. Apa yang paling ingin kamu tangani?','layanan berbagi materi kuliah'],
['Tim produk sedang merancang alat digital untuk membantu aktivitas sehari-hari mahasiswa. Bagian mana yang kamu pilih?','produk digital mahasiswa']
];
const dimensionActivities=[
[
'Membuat komputer mengenali objek pada foto terkait ${topic}.','Membandingkan hasil deteksi pada foto yang dikirim lewat ${topic}.','Menandai bagian gambar yang perlu dikenali untuk mendukung ${topic}.','Menyusun sistem yang menemukan perubahan visual terkait ${topic}.','Memeriksa alasan komputer keliru membaca gambar pendukung ${topic}.'
],
[
'Membuat asisten chat yang menjawab pertanyaan tentang ${topic}.','Mengelompokkan pesan pengguna mengenai ${topic} menurut maksudnya.','Mengubah rekaman penjelasan tentang ${topic} menjadi teks.','Membuat ringkasan otomatis mengenai ${topic} lalu memeriksa isinya.','Menyusun pencarian yang memahami pertanyaan sehari-hari tentang ${topic}.'
],
[
'Mengolah catatan penggunaan ${topic} untuk menemukan pola yang berguna.','Membuat grafik sederhana dari data ${topic} agar mudah dipahami.','Merapikan data ${topic} yang formatnya berbeda-beda.','Menyusun aliran data ${topic} agar laporan dapat diperbarui rutin.','Memilih informasi ${topic} yang paling membantu saat menentukan langkah berikutnya.'
],
[
'Mengatur siapa yang boleh membuka akun dan data ${topic}.','Menelusuri catatan aktivitas ${topic} untuk menemukan akses yang janggal.','Menguji perlindungan ${topic} dan mencatat bagian yang perlu diperbaiki.','Menyusun urutan kejadian dari bukti digital terkait ${topic}.','Membuat panduan agar pengguna menjaga akun ${topic} tetap aman.'
],
[
'Menghubungkan perangkat yang dipakai dalam ${topic} agar dapat bertukar data.','Menyiapkan layanan internet agar ${topic} tetap dapat diakses banyak pengguna.','Mencari penyebab perangkat pada ${topic} kehilangan koneksi.','Memasang sensor untuk memantau keadaan yang berkaitan dengan ${topic}.','Membuat perangkat otomatis yang membantu menjalankan ${topic}.'
],
[
'Merancang tampilan ${topic} agar informasi penting mudah ditemukan.','Membuat prototipe alur ${topic} sebelum tampilannya dibangun.','Menyusun animasi atau suara yang memberi respons saat ${topic} digunakan.','Membuat pengalaman digital interaktif untuk menjelajahi ${topic}.','Menguji tombol dan alur ${topic} bersama calon pengguna.'
],
[
'Membangun fitur utama aplikasi untuk menjalankan ${topic}.','Menulis pengujian untuk memastikan fitur ${topic} berjalan pada berbagai kondisi.','Menghubungkan halaman ${topic} dengan data yang disimpan aplikasi.','Mencari penyebab fitur ${topic} gagal dari pesan kesalahan.','Merapikan struktur kode agar aplikasi ${topic} mudah dikembangkan.'
],
[
'Berbicara dengan pengguna untuk memahami kebutuhan mereka terkait ${topic}.','Menentukan kebutuhan ${topic} yang perlu dikerjakan lebih dulu.','Memetakan proses ${topic} lalu menyusun rancangan layanan digitalnya.','Membandingkan ide pengembangan ${topic} berdasarkan manfaat bagi pengguna.','Menyusun target, jadwal, dan pembagian kerja untuk proyek ${topic}.'
]
];
const omissionOffsets=[1,3,5,7,2];
const questions=interestScenarios.map(([text,topic],index)=>{
  const firstOmission=index%dimensions.length;
  const secondOmission=(firstOmission+omissionOffsets[Math.floor(index/8)])%dimensions.length;
  const availableDimensions=dimensions.map((_,dimensionIndex)=>dimensionIndex)
    .filter((dimensionIndex)=>dimensionIndex!==firstOmission&&dimensionIndex!==secondOmission);
  const orderedDimensions=Array.from({length:dimensions.length},(_,offset)=>(index+offset)%dimensions.length)
    .filter((dimensionIndex)=>availableDimensions.includes(dimensionIndex));
  const activityVariant=index%dimensionActivities[0].length;
  return{
    text,
    options:orderedDimensions.map((dimensionIndex)=>({
      id:`q${index}-d${dimensionIndex}`,
      text:dimensionActivities[dimensionIndex][activityVariant].replaceAll('${topic}',topic),
      dimension:dimensionIndex
    }))
  };
});
const scenarios=[
{text:'Dalam proyek kelompok, bagian mana yang paling ingin kamu kerjakan?',options:['Membandingkan data pengguna untuk menemukan masalah utama','Membuat rancangan layar dan alur yang mudah dipahami','Membangun prototipe fitur yang bisa langsung dicoba','Mengatur hak akses agar data proyek tetap terlindungi','Menguji beberapa ide bersama calon pengguna','Menyusun target dan membagi tugas anggota tim']},
{text:'Saat menemukan masalah baru, tugas mana yang paling ingin kamu ambil?',options:['Mengumpulkan petunjuk dan mencari pola penyebabnya','Merancang solusi yang nyaman digunakan orang','Membuat alat digital untuk menyelesaikan masalahnya','Memeriksa risiko dan menutup celah yang bisa dimanfaatkan','Menguji beberapa dugaan lewat percobaan sederhana','Menentukan prioritas dan mengajak pihak terkait bekerja sama']},
{text:'Kamu punya waktu untuk membuat proyek kecil. Apa yang paling ingin kamu hasilkan?',options:['Grafik yang menjelaskan temuan dari sekumpulan data','Rancangan alur aplikasi yang bisa ditinjau pengguna','Website atau permainan mini dengan fitur yang berfungsi','Pemeriksaan keamanan untuk melindungi akun dan perangkat','Catatan hasil percobaan dari sensor atau teknologi AI','Rencana kegiatan digital lengkap dengan jadwal dan pembagian tugas']},
{text:'Setelah proyek selesai, hasil seperti apa yang paling ingin kamu lihat?',options:['Kesimpulan yang didukung pola dan bukti data','Rancangan yang membantu orang menyelesaikan tugas dengan mudah','Fitur aplikasi yang berjalan sesuai kebutuhan','Sistem yang lebih terlindungi dari akses yang tidak semestinya','Temuan baru setelah menguji beberapa pendekatan','Tim mencapai target melalui kerja yang teratur']},
{text:'Kelompokmu membuat dashboard dari survei mahasiswa. Bagian mana yang kamu pilih?',options:['Mencari pola dari jawaban survei dan merangkumnya','Menata grafik agar informasi mudah dibaca','Membangun halaman yang menampilkan hasil survei','Mengatur siapa yang dapat membuka data responden','Memeriksa apakah pertanyaan survei menghasilkan data yang berguna','Menyepakati target dan membagi pekerjaan tim']},
{text:'Kantin kampus ingin mencoba sistem antrean digital. Tugas mana yang paling ingin kamu kerjakan?',options:['Membandingkan lama antrean pada waktu yang berbeda','Merancang layar nomor antrean yang jelas bagi pengunjung','Membuat fitur untuk mengambil dan memanggil nomor antrean','Membatasi akses ke data pesanan dan akun petugas','Mengamati uji coba lalu mencatat masukan pengguna','Mengatur jadwal uji coba dan koordinasi dengan pihak kantin']}];
const jobs=[];
function add(code,title,category,description,skills,tools,project,weights,workStyles){jobs.push({code,title,category,description,skills,tools,project,weights,workStyles});}
// A: AI & Sains Data
add('A01','AI Engineer: Computer Vision Keamanan & Surveilans',0,'Mengenali objek atau kejadian dari gambar dan video untuk membantu pemantauan.','Python, ML, pengolahan citra','Python, OpenCV, PyTorch','Buat penghitung kendaraan dari video publik.',[5,0,2,2,1,1,2,0],['analisis','riset']);
add('A02','AI Engineer: Medical Imaging & E-Health',0,'Mengembangkan model bantu analisis citra medis dan solusi AI kesehatan.','Python, ML, etika data','Python, PyTorch, MONAI','Klasifikasikan citra medis terbuka untuk latihan, bukan diagnosis.',[5,1,2,1,0,0,2,1],['analisis','riset']);
add('A03','AI Engineer: Pertanian, Peternakan, Perikanan & Lingkungan',0,'Menerapkan AI pada gambar dan sensor untuk pertanian atau lingkungan.','Python, ML, sensor','Python, OpenCV, scikit-learn','Kelompokkan kondisi daun dari dataset terbuka.',[5,1,3,0,3,0,1,1],['analisis','riset']);
add('A04','AI Engineer: Self Adaptive dan Inspeksi Visual Industri',0,'Mendeteksi kondisi produk dan menyesuaikan sistem berdasarkan data.','Computer vision, ML','Python, OpenCV, PyTorch','Deteksi cacat sederhana pada gambar barang.',[5,0,2,1,3,0,2,0],['analisis','bangun']);
add('A05','NLP Engineer',0,'Mengembangkan teknologi untuk memproses dan memahami teks manusia.','Python, NLP, evaluasi model','Python, spaCy, Hugging Face','Kelompokkan berita berbahasa Indonesia.',[1,5,3,0,0,0,2,0],['analisis','riset']);
add('A06','Generative AI / LLM Engineer',0,'Merancang aplikasi berbasis model generatif dan menguji kualitasnya.','Python, prompt design, evaluasi AI','Python, API model, LangChain','Buat asisten tanya jawab dari catatan belajar.',[1,5,2,1,0,1,3,1],['bangun','riset']);
add('A07','Conversational & Speech AI Engineer',0,'Membangun sistem percakapan, pengenalan suara, atau suara sintetis.','NLP, audio, desain percakapan','Python, Whisper, Rasa','Buat prototipe FAQ suara yang mengubah ucapan menjadi teks.',[1,5,2,0,0,1,2,1],['bangun','desain']);
add('A08','Machine Learning Engineer / MLOps',0,'Membawa model ML ke aplikasi dan menjaga proses pelatihan serta pemantauannya.','Python, ML, deployment','scikit-learn, Docker, MLflow','Latih model klasifikasi dan sajikan sebagai API.',[3,2,4,1,3,0,4,0],['bangun','analisis']);
add('A09','Recommender System Engineer',0,'Menyarankan konten atau produk berdasarkan kebutuhan dan pola pengguna.','Python, statistik, evaluasi','Python, pandas, Surprise','Buat rekomendasi buku dari rating contoh.',[1,2,5,0,0,1,2,2],['analisis','riset']);
add('A10','Search & Information Retrieval Engineer',0,'Membangun pencarian untuk menemukan informasi relevan dari kumpulan dokumen.','Information retrieval, ranking','Elasticsearch, Python, OpenSearch','Buat pencarian untuk koleksi dokumen kuliah.',[0,3,5,0,1,0,3,1],['analisis','bangun']);
add('A11','Knowledge Graph Engineer',0,'Menyusun hubungan antarentitas agar informasi kompleks mudah dicari dan dipahami.','Pemodelan data, graph, query','Neo4j, Cypher, Python','Buat peta relasi tokoh dan topik materi belajar.',[1,2,5,0,0,0,2,1],['analisis','riset']);
add('A12','Data Scientist',0,'Menggunakan statistik dan ML untuk menjawab pertanyaan serta membuat perkiraan.','Statistik, Python, visualisasi','pandas, Jupyter, scikit-learn','Analisis dataset transportasi publik dan ceritakan temuan.',[2,1,5,0,1,0,1,1],['analisis','riset']);
add('A13','Data Analyst / Business Intelligence Analyst',0,'Mengolah data menjadi laporan dan visualisasi untuk mendukung keputusan.','SQL, statistik, komunikasi data','SQL, Power BI, Tableau','Buat dashboard dari data publik.',[0,1,5,0,0,0,1,2],['analisis','pimpin']);
add('A14','Data Engineer',0,'Membangun jalur pengumpulan dan pengolahan data yang konsisten.','SQL, Python, pipeline data','Python, Airflow, dbt','Buat pipeline kecil untuk merapikan data cuaca.',[0,1,5,0,2,0,3,0],['bangun','analisis']);
add('A15','GeoAI / Geospatial Data Analyst',0,'Menganalisis data lokasi dan peta, terkadang dengan machine learning.','GIS, analisis data, Python','QGIS, GeoPandas, Python','Petakan fasilitas umum dan jaraknya.',[2,0,5,0,2,1,0,1],['analisis','riset']);
add('A16','Database Administrator / Data Architect',0,'Merancang dan menjaga basis data agar aman, teratur, dan mudah digunakan.','SQL, pemodelan data, backup','PostgreSQL, MySQL, pgAdmin','Rancang basis data kecil untuk perpustakaan.',[0,0,4,2,2,0,3,1],['analisis','aman']);
// B: Keamanan Siber & Forensik Digital
add('B01','Cybersecurity Operations / SOC Analyst',1,'Memantau sinyal keamanan dan membantu merespons aktivitas mencurigakan.','Jaringan, log, respons insiden','SIEM, Wireshark, Linux','Baca log simulasi dan tandai aktivitas ganjil.',[0,1,1,5,2,0,1,1],['analisis','aman']);
add('B02','Penetration Tester / Ethical Hacker',1,'Menguji keamanan sistem dengan izin untuk menemukan kelemahan yang perlu diperbaiki.','Jaringan, keamanan web, pelaporan','Burp Suite, Nmap, Kali Linux','Kerjakan lab keamanan legal untuk latihan.',[0,1,1,5,3,0,1,0],['aman','riset']);
add('B03','Application Security / DevSecOps Engineer',1,'Membantu tim membangun aplikasi aman dengan pemeriksaan sepanjang proses pengembangan.','Secure coding, CI/CD, threat modeling','OWASP ZAP, GitHub Actions, Docker','Tambahkan pemeriksaan dependensi ke aplikasi demo.',[0,1,1,5,2,0,4,0],['aman','bangun']);
add('B04','Malware Analyst / Cyber Threat Intelligence Analyst',1,'Mempelajari perangkat lunak berbahaya dan informasi ancaman untuk memahami dampaknya.','Analisis malware, OS, riset ancaman','YARA, sandbox, Python','Rangkum pola dari laporan ancaman publik.',[1,1,2,5,1,0,1,0],['analisis','riset']);
add('B05','Digital Forensics Analyst / Investigator',1,'Mengumpulkan dan menganalisis bukti digital secara terstruktur saat penyelidikan.','Forensik digital, dokumentasi','Autopsy, FTK Imager, Wireshark','Analisis image disk latihan yang disediakan untuk belajar.',[0,1,2,5,0,0,1,1],['analisis','riset']);
add('B06','Multimedia Forensics / Deepfake Detection Analyst',1,'Memeriksa keaslian gambar, video, atau audio dan mencari tanda manipulasi.','Analisis media, computer vision','Python, OpenCV, ExifTool','Bandingkan metadata contoh media sintetis.',[3,2,2,5,0,1,1,0],['analisis','riset']);
add('B07','AI Security Engineer',1,'Menguji risiko keamanan pada model AI dan merancang perlindungan yang tangguh.','AI/ML, threat modeling, keamanan aplikasi','Python, garak, OWASP guidance','Uji input tak terduga pada chatbot demo milik sendiri.',[3,4,1,5,1,0,3,0],['aman','riset']);
add('B08','Cryptography / Blockchain Security Engineer',1,'Menerapkan kriptografi atau meninjau keamanan blockchain dan kontrak pintar.','Kriptografi, secure coding','Solidity, Foundry, OpenSSL','Buat demo tanda tangan digital atau uji kontrak lokal.',[0,1,2,5,1,0,3,0],['analisis','aman']);
add('B09','Cybersecurity Governance, Risk & Compliance Analyst',1,'Membantu organisasi memahami risiko keamanan dan memenuhi kebijakan yang relevan.','Analisis risiko, dokumentasi, komunikasi','Spreadsheet, Jira, ISO 27001','Buat daftar risiko dan kontrol untuk aplikasi contoh.',[0,1,1,5,0,0,0,4],['analisis','pimpin']);
// C: Jaringan, Cloud & IoT
add('C01','Network Engineer',2,'Merancang dan memelihara jaringan agar perangkat dapat berkomunikasi dengan baik.','TCP/IP, routing, troubleshooting','Cisco Packet Tracer, Wireshark','Simulasikan jaringan kecil untuk rumah atau lab.',[0,0,1,1,5,0,2,0],['bangun','analisis']);
add('C02','Network Security Engineer',2,'Menggabungkan jaringan dan keamanan untuk mengurangi risiko akses tak diinginkan.','Jaringan, firewall, pemantauan','pfSense, Wireshark, Linux','Rancang aturan firewall untuk jaringan simulasi.',[0,0,1,5,5,0,2,0],['aman','bangun']);
add('C03','Cloud Engineer',2,'Menyiapkan layanan cloud, mengatur akses, dan menjaga infrastruktur digital.','Cloud, Linux, jaringan','AWS, Azure, Terraform','Terbitkan website statis pada hosting gratis.',[0,0,2,1,5,0,3,0],['bangun','analisis']);
add('C04','DevOps / Site Reliability Engineer',2,'Mengotomatisasi rilis dan menjaga layanan tetap andal serta mudah dipulihkan.','Linux, CI/CD, observability','Docker, GitHub Actions, Prometheus','Buat pipeline otomatis untuk aplikasi demo.',[0,0,2,1,5,0,4,1],['bangun','analisis']);
add('C05','IoT Engineer',2,'Menghubungkan sensor dan perangkat fisik dengan perangkat lunak.','Elektronika, sensor, pemrograman','ESP32, Arduino, MQTT','Buat sensor suhu dan tampilkan hasil bacaannya.',[2,0,2,0,5,1,2,0],['bangun','riset']);
add('C06','Robotics & Autonomous Systems Engineer',2,'Membuat robot yang merasakan lingkungan dan menentukan tindakan.','Robotika, kontrol, pemrograman','ROS, Arduino, Python','Program robot virtual mengikuti jalur sederhana.',[3,0,1,0,5,1,3,0],['bangun','riset']);
// D: Multimedia, Game & Media Interaktif
add('D01','Game Developer (Gameplay Programmer)',3,'Membangun mekanik dan fitur permainan agar gameplay berjalan sesuai rancangan.','Pemrograman, logika permainan','Unity, Godot, C#','Buat game 2D dengan satu tujuan dan skor.',[1,0,1,0,0,5,4,0],['bangun','desain']);
add('D02','Game AI Programmer',3,'Membuat karakter atau sistem game yang bereaksi terhadap pemain.','AI dasar, algoritma, pemrograman game','Unity, Godot, Python','Buat NPC yang memilih tindakan sederhana.',[4,1,1,0,0,4,3,0],['bangun','analisis']);
add('D03','Technical Artist / 3D Animator',3,'Menjembatani seni dan teknologi untuk membuat aset 3D dan animasi.','3D, animasi, scripting','Blender, Unity, Unreal Engine','Animasi objek 3D sederhana untuk scene kecil.',[0,0,0,0,0,5,2,0],['desain','bangun']);
add('D04','XR (AR/VR) Developer',3,'Membangun pengalaman augmented atau virtual reality yang berguna dan alami.','Pemrograman, 3D, interaksi','Unity, AR Foundation, Blender','Buat prototipe AR yang menampilkan objek informasi.',[1,0,1,0,2,5,3,0],['bangun','desain']);
add('D05','UI/UX Designer',3,'Memahami pengguna lalu merancang tampilan dan alur produk yang mudah dipakai.','Riset pengguna, prototyping, desain','Figma, FigJam, Maze','Rancang ulang peminjaman buku dan minta masukan teman.',[0,0,0,0,0,5,1,3],['desain','analisis']);
add('D06','Multimedia Systems & Video Streaming Engineer',3,'Membangun sistem pemrosesan dan pengiriman audio-video yang lancar.','Multimedia, jaringan, backend','FFmpeg, WebRTC, HLS','Buat demo pemutar video konten bebas lisensi.',[0,0,2,0,3,5,3,0],['bangun','analisis']);
add('D07','Edutech & Interactive Media Developer',3,'Membuat teknologi pendidikan dan konten interaktif untuk mendukung pembelajaran.','Web, desain pembelajaran, interaksi','JavaScript, H5P, Figma','Buat kuis interaktif tentang topik yang kamu sukai.',[0,1,0,0,0,5,3,2],['desain','bangun']);
// E: Rekayasa Perangkat Lunak & Produk Digital
add('E01','Backend Engineer',4,'Membangun logika, API, dan pengolahan data di balik aplikasi.','Pemrograman, API, basis data','Node.js, Laravel, PostgreSQL','Buat API pencatatan tugas dengan operasi dasar.',[0,1,2,1,1,0,5,0],['bangun','analisis']);
add('E02','Frontend / Web Developer',4,'Menerjemahkan desain menjadi halaman web responsif dan interaktif.','HTML, CSS, JavaScript, aksesibilitas','HTML, CSS, JavaScript','Buat website portofolio yang nyaman di ponsel.',[0,1,1,0,0,3,5,0],['bangun','desain']);
add('E03','Full-stack Developer',4,'Mengerjakan antarmuka dan server aplikasi serta menghubungkan keduanya.','Frontend, backend, basis data','JavaScript, Node.js, PostgreSQL','Buat aplikasi daftar bacaan dengan penyimpanan data.',[0,1,2,0,1,1,5,0],['bangun','analisis']);
add('E04','Mobile Application Developer',4,'Membuat aplikasi ponsel yang responsif dan sesuai kebiasaan penggunanya.','Pemrograman mobile, UI, API','Flutter, Kotlin, React Native','Buat aplikasi pengingat atau jadwal kuliah.',[0,1,1,0,1,2,5,0],['bangun','desain']);
add('E05','Software QA / Test Automation Engineer',4,'Merancang pengujian agar kesalahan ditemukan lebih awal dan kualitas terjaga.','Logika, test design, otomasi','Playwright, Selenium, Postman','Tulis skenario uji halaman login dan otomatisasi satu alur.',[0,0,1,1,1,0,5,1],['analisis','bangun']);
add('E06','Systems Analyst / Business Analyst TI',4,'Menghubungkan kebutuhan pengguna dengan rancangan solusi dan kebutuhan sistem.','Analisis proses, komunikasi, dokumentasi','Miro, Jira, UML','Petakan proses peminjaman barang dan usulkan perbaikan.',[0,0,1,0,0,1,3,5],['analisis','pimpin']);
add('E07','GovTech / e-Government Developer',4,'Membangun aplikasi agar layanan publik mudah diakses dan dikelola.','Web, aksesibilitas, privasi','Laravel, PostgreSQL, Figma','Buat prototipe direktori layanan publik sekitar.',[0,0,1,1,1,1,4,4],['bangun','pimpin']);
add('E08','Blockchain & Fintech Developer',4,'Membangun aplikasi keuangan digital atau blockchain dengan fokus keandalan.','Pemrograman, basis data, keamanan','Solidity, JavaScript, Hardhat','Buat simulasi pencatatan transaksi di jaringan lokal.',[0,0,2,3,1,0,4,2],['bangun','analisis']);
add('E09','Technopreneur / Digital Product Manager',4,'Menentukan masalah produk, merancang arah, dan belajar dari respons pengguna.','Riset pengguna, prioritas produk','Figma, Notion, Jira','Wawancarai calon pengguna dan buat prototipe solusi.',[0,0,1,0,0,2,2,5],['desain','pimpin']);
add('E10','IT Project Manager / Scrum Master',4,'Membantu tim merencanakan pekerjaan dan menyelesaikan proyek teknologi.','Komunikasi, perencanaan, fasilitasi','Jira, Trello, Notion','Rencanakan website kelas di papan tugas sederhana.',[0,0,0,0,1,0,2,5],['pimpin','analisis']);
const baseQuestions=[...questions.map((question,index)=>({...question,type:'interest',id:`q${index}`})),...scenarios.map((question,index)=>({
  text:question.text,
  options:question.options.map((text,optionIndex)=>({id:`s${index}-a${optionIndex}`,text,style:styles[optionIndex].key})),
  type:'style',
  id:`s${index}`
}))];
const storageKey='techcareer-finder-v3';
const legacyStorageKeys=['techcareer-finder-v2','techcareer-finder-v1'];
const minimumValidAnswers=3;
const debugRecommendationsEnabled=new URLSearchParams(window.location.search).get('debugRecommendations')==='1';
let answers={};
let activeQuestions=[...baseQuestions];
let currentIndex=0;
let lastResults=null;
let legacyProgressDiscarded=false;
const views=[...document.querySelectorAll('.view')];
const $=(selector)=>document.querySelector(selector);

function showView(id){
  views.forEach((view)=>{
    const active=view.id===id;
    view.hidden=!active;
    view.classList.toggle('active',active);
  });
  window.scrollTo({top:0,behavior:'smooth'});
}

function validResponsesForDimension(dimensionIndex){
  let selectedCount=0;
  let opportunityCount=0;
  for(const [questionIndex,question] of questions.entries()){
    const selectedOption=question.options.find((option)=>option.id===answers[`q${questionIndex}`]);
    if(!selectedOption){
      continue;
    }
    opportunityCount+=question.options.some((option)=>option.dimension===dimensionIndex)?1:0;
    selectedCount+=selectedOption.dimension===dimensionIndex?1:0;
  }
  const rate=opportunityCount?selectedCount/opportunityCount:null;
  return{selectedCount,opportunityCount,rate};
}

function dimensionData(){
  const responses=dimensions.map((_,index)=>validResponsesForDimension(index));
  const preferenceTotal=responses.reduce((sum,response)=>sum+(response.rate??0),0);
  return dimensions.map((dimension,index)=>{
    const response=responses[index];
    return{
      ...dimension,
      index,
      validCount:response.selectedCount,
      opportunityCount:response.opportunityCount,
      preferenceRate:response.rate,
      score:preferenceTotal&&response.rate!==null?(response.rate/preferenceTotal)*100:null,
      sufficient:response.opportunityCount>=minimumValidAnswers
    };
  });
}

function buildQuestionFlow(){
  activeQuestions=[...baseQuestions];
}

function saveProgress(){
  try{
    localStorage.setItem(storageKey,JSON.stringify({
      answers,
      currentQuestionId:activeQuestions[currentIndex]?.id??baseQuestions[0].id
    }));
  }catch(error){
    $('#saved-indicator').textContent='Sesi aktif';
  }
}

function restoreProgress(){
  try{
    const current=JSON.parse(localStorage.getItem(storageKey)||'null');
    if(current&&current.answers&&!Array.isArray(current.answers)&&typeof current.answers==='object'){
      answers=Object.fromEntries(baseQuestions.map((question)=>{
        const value=current.answers[question.id];
        const isValid=typeof value==='string'&&question.options.some((option)=>option.id===value);
        return[question.id,isValid?value:null];
      }));
      buildQuestionFlow();
      const savedIndex=activeQuestions.findIndex((question)=>question.id===current.currentQuestionId);
      currentIndex=savedIndex>=0?savedIndex:0;
      legacyProgressDiscarded=false;
      $('#storage-reset-notice').hidden=true;
      return;
    }
    answers={};
    currentIndex=0;
    buildQuestionFlow();
    for(const legacyKey of legacyStorageKeys){
      if(localStorage.getItem(legacyKey)!==null){
        legacyProgressDiscarded=true;
        localStorage.removeItem(legacyKey);
      }
    }
  }catch(error){
    answers={};
    buildQuestionFlow();
    currentIndex=0;
  }
  $('#storage-reset-notice').hidden=!legacyProgressDiscarded;
}

function renderQuestion(){
  const question=activeQuestions[currentIndex];
  const isStyle=question.type==='style';
  const progress=Math.round((currentIndex+1)*100/baseQuestions.length);
  $('#question-count').textContent=`Pertanyaan ${currentIndex+1} dari ${baseQuestions.length}`;
  $('#progress-percent').textContent=`${progress}%`;
  $('#progress-fill').style.width=`${progress}%`;
  $('.progress-track').setAttribute('aria-valuemax',String(baseQuestions.length));
  $('.progress-track').setAttribute('aria-valuenow',String(currentIndex+1));
  $('#question-dimension').textContent=isStyle
    ?'PREFERENSI GAYA KERJA'
    :'PILIHAN MINAT BIDANG TI';
  $('#question-title').textContent=question.text;
  $('#question-hint').textContent=isStyle
    ?'Pilih satu bagian pekerjaan yang paling sesuai dengan cara kerja yang kamu sukai.'
    :'Pilih satu aktivitas yang paling ingin kamu kerjakan dalam situasi ini.';
  if(legacyProgressDiscarded){
    $('#question-hint').textContent=`Format tes telah diperbarui dan jawaban lama dihapus. Silakan isi kuesioner baru. ${$('#question-hint').textContent}`;
  }
  $('#answer-options').innerHTML=question.options.map((option,index)=>{
    const selected=answers[question.id]===option.id;
    const letter=String.fromCharCode(65+index);
    return `<button type="button" class="answer-option${selected?' selected':''}" data-value="${option.id}" aria-pressed="${selected}"><span class="option-number">${letter}</span><span>${option.text}</span></button>`;
  }).join('');
  $('#previous-button').disabled=currentIndex===0;
  $('#next-button').disabled=answers[question.id]===null||answers[question.id]===undefined;
  $('#next-button').innerHTML=currentIndex===activeQuestions.length-1
    ?'Lanjut ke Ringkasan <span aria-hidden="true">→</span>'
    :'Selanjutnya <span aria-hidden="true">→</span>';
}

function pct(value){
  return Number.isFinite(value)?Math.round(Math.max(0,Math.min(100,value))):0;
}

function calculateResults(){
  const dimensionScores=dimensionData();
  const rankedDimensions=[...dimensionScores].sort((first,second)=>{
    if(first.score===null&&second.score===null){
      return first.index-second.index;
    }
    if(first.score===null){
      return 1;
    }
    if(second.score===null){
      return -1;
    }
    return second.score-first.score||first.index-second.index;
  });
  const selectedStyles=baseQuestions
    .filter((question)=>question.type==='style')
    .map((question)=>question.options.find((option)=>option.id===answers[question.id])?.style)
    .filter((style)=>typeof style==='string');
  const scoredJobs=jobs.map((role)=>{
    const knownWeight=role.weights.reduce((sum,weight,index)=>sum+(dimensionScores[index].score===null?0:weight),0);
    const weightedInterest=role.weights.reduce((sum,weight,index)=>{
      const score=dimensionScores[index].score;
      return score===null?sum:sum+weight*score;
    },0);
    const interestScore=knownWeight?weightedInterest/knownWeight:50;
    const matchingStyles=selectedStyles.filter((style)=>role.workStyles.includes(style)).length;
    const styleScore=selectedStyles.length?matchingStyles/selectedStyles.length*100:50;
    const interestContribution=interestScore*.88;
    const styleContribution=styleScore*.12;
    const score=interestContribution+styleContribution;
    const dimensionContributions=role.weights.map((weight,index)=>{
      const dimensionScore=dimensionScores[index].score;
      const interestPoints=dimensionScore===null?0:weight*dimensionScore;
      const interestShare=knownWeight&&dimensionScore!==null?interestPoints/knownWeight:0;
      return{
        index,
        dimension:dimensions[index].short,
        userScore:dimensionScore,
        roleWeight:weight,
        interestPoints,
        interestShare,
        finalContribution:interestShare*.88
      };
    });
    return{
      ...role,
      score:Number.isFinite(score)?Math.max(0,Math.min(100,score)):50,
      calculation:{interestScore,styleScore,interestContribution,styleContribution,dimensionContributions}
    };
  }).sort((first,second)=>second.score-first.score||first.code.localeCompare(second.code));
  return{
    scores:dimensionScores.map((dimension)=>dimension.score),
    scoredJobs,
    rankedDimensions,
    insufficientDimensions:dimensionScores.filter((dimension)=>!dimension.sufficient)
  };
}

function logRecommendationDebug(scoredJobs){
  if(!debugRecommendationsEnabled){
    return;
  }
  const rows=scoredJobs.map((role)=>({
    profession:role.title,
    interestScore:role.calculation.interestScore,
    styleScore:role.calculation.styleScore,
    finalScore:role.score,
    styleContribution:role.calculation.styleContribution,
    ...Object.fromEntries(role.calculation.dimensionContributions.map((contribution)=>[
      contribution.dimension,
      contribution.finalContribution
    ]))
  }));
  console.table(rows);
}

function renderDataWarnings(target,insufficientDimensions){
  const warning=$(target);
  if(!insufficientDimensions.length){
    warning.hidden=true;
    warning.innerHTML='';
    return;
  }
  warning.hidden=false;
  warning.innerHTML=`<b>Data pilihan belum cukup pada ${insufficientDimensions.length} dimensi.</b><ul>${insufficientDimensions.map((dimension)=>`<li>${dimension.short}: ${dimension.opportunityCount} kesempatan terlihat; perlu sedikitnya ${minimumValidAnswers}.</li>`).join('')}</ul><span>Lengkapi pertanyaan yang belum dijawab agar perbandingan antardimensi lebih adil.</span>`;
}

function jobCard(role,rank){
  const related=role.calculation.dimensionContributions
    .filter((dimension)=>dimension.roleWeight>0&&dimension.userScore!==null)
    .sort((first,second)=>second.finalContribution-first.finalContribution||first.index-second.index)
    .slice(0,2);
  const reason=related.length
    ?`Kontribusi minat terbesar berasal dari <b>${related[0].dimension.toLowerCase()}</b> (${pct(related[0].userScore)}%; bobot profesi ${related[0].roleWeight}/5)${related[1]?` dan <b>${related[1].dimension.toLowerCase()}</b> (${pct(related[1].userScore)}%; bobot ${related[1].roleWeight}/5)`:''}. Kecocokan gaya kerja: ${pct(role.calculation.styleScore)}%.`
    :'Data minat belum cukup untuk menjelaskan kecocokan bidang ini.';
  const choice=rank===1?'Pilihan Utama':'Pilihan Kedua';
  return `<article class="job-card job-card-${rank===1?'primary':'secondary'}"><div class="job-card-top"><span class="job-choice">${choice}</span><span class="job-score">${pct(role.score)}% cocok</span></div><span class="job-code">${role.code}</span><h3>${role.title}</h3><span class="job-category">${categories[role.category]}</span><p class="job-description">${role.description}</p><p class="job-reason">${reason}</p><dl class="job-details"><div><dt>Skill awal</dt><dd>${role.skills}</dd></div><div><dt>Teknologi / tools</dt><dd>${role.tools}</dd></div><div class="job-project"><dt>Ide proyek pemula</dt><dd>${role.project}</dd></div></dl></article>`;
}

function renderResults(){
  lastResults=calculateResults();
  const{scoredJobs,rankedDimensions,insufficientDimensions}=lastResults;
  logRecommendationDebug(scoredJobs);
  const top=rankedDimensions.find((dimension)=>dimension.score!==null);
  const profileNames=[
    'The Visual AI Explorer',
    'The Language & AI Explorer',
    'The Data Explorer',
    'The Cyber Guardian',
    'The Connected Systems Builder',
    'The Creative Experience Designer',
    'The Software Maker',
    'The Digital Product Navigator'
  ];
  $('#profile-name').textContent=top?profileNames[top.index]:'Profil minat belum cukup data';
  $('#profile-description').textContent=top
    ?`Pilihan aktivitasmu paling banyak mengarah ke ${top.short}. Kamu tampak ${top.reason}. Cobalah proyek kecil untuk mengeksplorasi bidang ini.`
    :'Belum ada cukup pilihan untuk membentuk peta preferensi. Lengkapi pertanyaan yang tersedia lalu lihat hasilnya kembali.';
  $('#dimension-chart').innerHTML=rankedDimensions.map((dimension)=>{
    const hasScore=dimension.score!==null;
    return `<div class="dimension-row${dimension.sufficient?'':' is-insufficient'}"><span class="dimension-name">${dimension.name}</span><span class="dimension-track${hasScore?'':' is-empty'}"><i style="width:${hasScore?pct(dimension.score):0}%"></i></span><span class="dimension-value">${hasScore?`${pct(dimension.score)}%`:'Data kurang'}</span></div>`;
  }).join('');
  $('#top-fields').innerHTML=rankedDimensions.slice(0,3).map((dimension,index)=>{
    const score=dimension.score===null?'Belum cukup data':`${pct(dimension.score)}%`;
    const summary=dimension.score===null?'Jawaban valid belum cukup untuk membentuk skor.':`Kamu ${dimension.reason}.`;
    return `<article class="field-card"><span class="field-rank">0${index+1}</span><div><h3>${dimension.short}</h3><p>${summary}</p></div><span class="field-score">${score}</span></article>`;
  }).join('');
  $('#job-recommendations').innerHTML=scoredJobs.slice(0,2).map((role,index)=>jobCard(role,index+1)).join('');
  renderDataWarnings('#result-data-note',insufficientDimensions);
  const best=scoredJobs[0];
  $('#next-step-title').textContent=`Coba proyek kecil: ${best.title}`;
  $('#next-step-copy').textContent=`${best.project} Mulai dengan materi dasar dan alat gratis; setelah mencoba, catat bagian yang terasa seru.`;
  $('#role-count').textContent=String(scoredJobs.length);
  $('#all-jobs-list').innerHTML=scoredJobs.map((role)=>`<div class="all-job-row"><span class="job-code">${role.code}</span><span><b>${role.title}</b><small>${categories[role.category]}</small></span><strong>${pct(role.score)}%</strong></div>`).join('');
}

function firstUnanswered(){
  return activeQuestions.findIndex((question)=>answers[question.id]===null||answers[question.id]===undefined);
}

function showConfirmation(){
  const result=calculateResults();
  $('#confirm-summary').innerHTML=`<span><b>${questions.length}</b>Pertanyaan minat</span><span><b>${scenarios.length}</b>Pilihan gaya kerja</span><span><b>${jobs.length}</b>Profesi dianalisis</span>`;
  renderDataWarnings('#confirm-data-note',result.insufficientDimensions);
  showView('confirm');
}

function beginQuiz(){
  restoreProgress();
  const first=firstUnanswered();
  if(first!==-1){
    currentIndex=Math.min(currentIndex,first);
  }
  renderQuestion();
  showView('quiz');
}

function openModal(){
  $('#job-modal').hidden=false;
  document.body.classList.add('modal-open');
  $('#close-modal').focus();
}

function closeModal(){
  $('#job-modal').hidden=true;
  document.body.classList.remove('modal-open');
  $('#all-recommendations').focus();
}

$('#start-button').addEventListener('click',beginQuiz);
$('#exit-quiz').addEventListener('click',()=>showView('home'));
$('#answer-options').addEventListener('click',(event)=>{
  const option=event.target.closest('.answer-option');
  if(!option){
    return;
  }
  const question=activeQuestions[currentIndex];
  const value=option.dataset.value;
  answers[question.id]=value;
  saveProgress();
  renderQuestion();
});
$('#previous-button').addEventListener('click',()=>{
  if(currentIndex>0){
    currentIndex--;
    saveProgress();
    renderQuestion();
  }
});
$('#next-button').addEventListener('click',()=>{
  const question=activeQuestions[currentIndex];
  if(answers[question.id]===null||answers[question.id]===undefined){
    return;
  }
  if(currentIndex<activeQuestions.length-1){
    currentIndex++;
    saveProgress();
    renderQuestion();
    return;
  }
  const missing=firstUnanswered();
  if(missing!==-1){
    currentIndex=missing;
    renderQuestion();
    return;
  }
  showConfirmation();
});
$('#review-answers').addEventListener('click',()=>{
  currentIndex=baseQuestions.length-1;
  renderQuestion();
  showView('quiz');
});
$('#show-results').addEventListener('click',()=>{
  renderResults();
  showView('results');
});
$('#all-recommendations').addEventListener('click',openModal);
$('#close-modal').addEventListener('click',closeModal);
$('#job-modal').addEventListener('click',(event)=>{
  if(event.target.matches('[data-close-modal]')){
    closeModal();
  }
});
document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape'&&!$('#job-modal').hidden){
    closeModal();
  }
});
$('#print-results').addEventListener('click',()=>window.print());
$('#restart-test').addEventListener('click',()=>{
  answers={};
  activeQuestions=[...baseQuestions];
  currentIndex=0;
  lastResults=null;
  legacyProgressDiscarded=false;
  $('#storage-reset-notice').hidden=true;
  try{
    localStorage.removeItem(storageKey);
    legacyStorageKeys.forEach((key)=>localStorage.removeItem(key));
  }catch(error){}
  showView('home');
});
restoreProgress();

