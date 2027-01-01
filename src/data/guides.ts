import { BlogPost } from "@/types/blog";
import courtyardHouse from "@/Archive/Projects/courtyard-house_01.jpg";
import aorInterior from "@/Archive/Services/07aor-min.jpg";
import horizonHills from "@/Archive/Projects/10-horizon-hills--min.jpg";
import indahPutraBungalow from "@/Archive/Projects/2-min.jpg";
import iconicTerrace from "@/Archive/Projects/81.jpg";
import suteraTerrace from "@/Archive/Projects/sutera_01-min.jpg";
import kluangFarmhouse from "@/Archive/Projects/KLUANGRESORTFARMHOUSE/bg_01.jpg";
import eastMeetsWest from "@/Archive/Projects/emw_01-min.jpg";
import iconicTerraceBedroom from "@/Archive/Projects/71.jpg";
import suteraLiving from "@/Archive/Projects/sutera_02-min.jpg";
import suteraSideWindow from "@/Archive/Projects/sutera_04-min.jpg";
import ritzCarlton from "@/Archive/Projects/1211.jpg";
import rabbitHoleSeating from "@/Archive/Projects/251110168_10159342382503405_581814993081392584_n.jpg";

// Journal guides that live in the repo instead of Supabase. They render instantly
// (no fetch), so the prerendered page carries the full article.
// Legal and regulatory facts must match the sources listed at the end of each guide.
export const LOCAL_GUIDES: BlogPost[] = [
  {
    id: "rumah-teres-2-tingkat-malaysia",
    slug: "rumah-teres-2-tingkat-malaysia",
    createdAt: "2026-12-29T15:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: suteraTerrace,
    lang: "ms",
    alternates: [{ lang: "en", path: "/blog/double-storey-terrace-house-malaysia" }],
    title: "Rumah Teres 2 Tingkat di Malaysia: Saiz Lot, Keluasan Lantai dan Idea Reka Bentuk",
    seoTitle: "Rumah Teres 2 Tingkat: Saiz Lot, Keluasan dan Reka Bentuk",
    excerpt:
      "Rumah teres 2 tingkat berdiri di atas lot yang sempit dan panjang, dengan jiran di kiri dan kanan. Panduan ini menunjukkan saiz lot minimum, cara mengira keluasan lantai yang tinggal selepas anjakan, dan cara membawa cahaya serta udara ke tengah rumah.",
    content: `
<h2>Jawapan ringkas</h2>
<p>Rumah teres 2 tingkat berdiri di atas lot yang sempit dan panjang, dan berkongsi dinding dengan rumah sebelah. Tiga perkara menentukan apa yang boleh anda bina atau ubah:</p>
<ul>
  <li><strong>Saiz lot.</strong> Garis panduan perumahan nasional menetapkan lot minimum 18 × 65 kaki (5.5 × 19.8 meter) bagi rumah teres kos sederhana dua hingga tiga tingkat. Majlis Bandaraya Johor Bahru (MBJB) memakai ukuran yang sama bagi unit tengah.</li>
  <li><strong>Anjakan.</strong> Kedua-duanya menghendaki sekurang-kurangnya 20 kaki (6.1 meter) di hadapan rumah.</li>
  <li><strong>Cahaya dan udara.</strong> Setiap bilik perlukan tingkap, sedangkan unit tengah tidak mempunyai dinding luar di sisi. Sebab itu telaga udara dan tingkap bumbung sangat berguna.</li>
</ul>
<p>Panduan ini untuk rumah atas tanah di Semenanjung Malaysia. Panduan ini juga ada dalam <a href="/blog/double-storey-terrace-house-malaysia" hreflang="en">bahasa Inggeris</a>.</p>

<h2>Apa maksud rumah teres?</h2>
<p>Undang-Undang Kecil Bangunan Seragam 1984 (UBBL) mentakrifkan rumah teres sebagai unit kediaman tunggal yang menjadi sebahagian daripada deretan sekurang-kurangnya tiga rumah. Dinding yang memisahkan dua rumah milik pemilik berlainan dipanggil <em>dinding dua pihak</em> (<em>party wall</em>).</p>
<ul>
  <li><strong>Unit tengah</strong> diapit jiran di kiri dan kanan. Cahaya dan angin hanya boleh masuk dari depan, belakang dan bumbung.</li>
  <li><strong>Unit tepi atau lot penjuru</strong> mempunyai satu sisi terbuka, jadi tingkap boleh diletakkan di sepanjang sisi itu.</li>
</ul>

<h2>Saiz lot dan anjakan rumah teres 2 tingkat</h2>
<ul>
  <li><strong>Lot unit tengah:</strong> sekurang-kurangnya 18 × 65 kaki, iaitu 1,170 kaki persegi.</li>
  <li><strong>Lot di tepi rizab jalan (MBJB):</strong> sekurang-kurangnya 38 × 65 kaki.</li>
  <li><strong>Anjakan hadapan:</strong> sekurang-kurangnya 20 kaki.</li>
  <li><strong>Sisi lot penjuru yang menghadap jalan:</strong> sekurang-kurangnya 20 kaki.</li>
  <li><strong>Anjung kereta:</strong> hujungnya sekurang-kurangnya 10 kaki dari sempadan lot, mengikut garis panduan nasional.</li>
  <li><strong>Lorong belakang:</strong> 20 kaki jika rumah tiada anjakan belakang. Garis panduan nasional juga membenarkan lorong 15 kaki jika rumah berundur 2.5 kaki di belakang. MBJB menetapkan lorong 20 kaki.</li>
  <li><strong>Ketinggian:</strong> sehingga tiga tingkat.</li>
</ul>
<p>Angka ini ialah piawaian perancangan bagi pembangunan perumahan. Rumah lama mungkin berbeza, jadi semak geran dan pelan asal rumah anda dahulu.</p>

<h2>Kira keluasan lantai rumah teres anda</h2>
<p>Anda boleh membuat anggaran awal dengan tiga langkah:</p>
<ol>
  <li>Ambil panjang lot dan tolak 20 kaki untuk anjakan hadapan.</li>
  <li>Darabkan bakinya dengan lebar lot. Hasilnya ialah had atas tapak rumah bagi satu tingkat.</li>
  <li>Tolak pula ruang yang perlu dibiarkan terbuka, seperti telaga udara atau halaman belakang.</li>
</ol>
<p>Had atas selepas langkah kedua, bagi unit tengah tanpa anjakan belakang:</p>
<ul>
  <li><strong>Lot 18 × 65 kaki:</strong> 18 × 45 = 810 kaki persegi setingkat.</li>
  <li><strong>Lot 20 × 65 kaki:</strong> 20 × 45 = 900 kaki persegi setingkat.</li>
  <li><strong>Lot 20 × 70 kaki:</strong> 20 × 50 = 1,000 kaki persegi setingkat.</li>
  <li><strong>Lot 22 × 70 kaki:</strong> 22 × 50 = 1,100 kaki persegi setingkat.</li>
</ul>
<p><strong>Kenapa langkah ketiga penting?</strong> Bagi rumah yang bersempadan dengan jalan dan lorong belakang, UBBL menghendaki kawasan lapang tidak kurang daripada satu pertiga kawasan binaan. Separuh lebar lorong belakang boleh dikira sebagai kawasan lapang, tetapi anjakan hadapan rumah teres tidak boleh.</p>
<p>Contohnya, jika rumah memenuhi kesemua 810 kaki persegi, satu pertiganya ialah 270 kaki persegi. Separuh lorong 20 kaki hanya memberi 10 × 18 = 180 kaki persegi. Kekurangan 90 kaki persegi itu perlu datang daripada lot anda sendiri. Ini kiraan kasar kami untuk menunjukkan caranya; arkitek dan majlis anda yang mengesahkan angka sebenar.</p>

<h2>Contoh keratan rumah teres 2 tingkat</h2>
<p>Keratan ialah lukisan rumah yang "dipotong" dari atas ke bawah. Kami melukis contoh ini khas untuk panduan ini. Ia menunjukkan prinsip reka bentuk sahaja, bukan pelan projek dan bukan pelan untuk dibina.</p>
<img src="/images/guides/keratan-rumah-teres-2-tingkat.svg" alt="Contoh keratan rumah teres 2 tingkat di atas lot 18 × 65 kaki: anjakan hadapan 20 kaki, anjung kereta, telaga udara di tengah, tingkap bumbung di atas tangga dan lorong belakang" width="720" height="870" loading="lazy" />
<p>Perhatikan nombor 3 dan 4. Tanpa keduanya, bahagian tengah rumah bergantung sepenuhnya pada tingkap di depan dan belakang yang jauh.</p>

<h2>Idea reka bentuk rumah teres yang sempit</h2>
<h3>Bawa cahaya dari atas</h3>
<p>Tingkap bumbung di atas tangga atau telaga udara di tengah rumah memberi cahaya siang kepada ruang yang paling gelap. Jika telaga udara disediakan, UBBL menetapkan saiznya. Bagi bangunan sehingga dua tingkat, keluasannya sekurang-kurangnya 7 meter persegi dan lebarnya sekurang-kurangnya 2.5 meter. Telaga udara untuk bilik air dan tandas sahaja boleh lebih kecil: 3.5 meter persegi dan 2 meter lebar.</p>
<h3>Biar angin melintasi rumah</h3>
<p>Sejajarkan bukaan di depan dengan bukaan di belakang, dan kurangkan dinding di tingkat bawah jika boleh. Setiap bilik kediaman perlukan tingkap sekurang-kurangnya 10% daripada keluasan lantainya, dan separuh daripadanya mesti boleh dibuka untuk laluan udara. Bilik tidur 120 kaki persegi, misalnya, perlukan tingkap 12 kaki persegi, dengan 6 kaki persegi yang boleh dibuka. Bilik air pula perlukan bukaan sekurang-kurangnya 0.2 meter persegi.</p>
<h3>Teduhkan bahagian depan</h3>
<p>Unjuran bumbung, kekisi dan tingkap yang masuk ke dalam dapat melindungi bilik depan daripada matahari. Ia juga menjaga privasi daripada pandangan jalan.</p>
<h3>Susun ruang mengikut cahaya</h3>
<p>Letakkan ruang tamu dan bilik tidur di tempat yang ada tingkap. Stor, almari dan tangga boleh mengisi bahagian tengah.</p>

<h2>Sebelum renovate rumah teres 2 tingkat</h2>
<ul>
  <li><strong>Jangan tutup ruang terbuka tanpa kebenaran.</strong> Jika halaman belakang atau telaga udara disediakan untuk memenuhi UBBL, anda perlukan kebenaran bertulis majlis sebelum mengubah atau membumbungkannya. Majlis boleh mengarahkan bumbung itu dirobohkan.</li>
  <li><strong>Hormati dinding dua pihak.</strong> Membuat bukaan pada dinding ini, contohnya untuk menyambungkan dua unit, perlukan izin bertulis pemilik hartanah yang berkenaan.</li>
  <li><strong>Semak permit dahulu.</strong> Tambahan ruang dan perubahan struktur perlukan pelan yang diluluskan. Senarai kategori kerja dan dokumen ada dalam panduan <a href="/blog/renovate-rumah-malaysia">Renovate Rumah di Malaysia</a>.</li>
</ul>
<p>Jika anda mahu menyambung dapur atau bahagian belakang, baca juga <a href="/blog/house-extension-malaysia" hreflang="en">panduan sambungan rumah</a> kami (dalam bahasa Inggeris).</p>

<h2>Contoh projek rumah teres kami di Johor Bahru</h2>
<ul>
  <li><a href="/project/iconic-terrace/">The Iconic Terrace</a>: cabarannya ialah menjadikan rumah teres yang seragam sebuah kediaman yang tersendiri, tanpa menjejaskan keselesaan atau kecekapan pembinaan. Jawapannya ialah perincian fasad, ruang dalaman yang luas dan pilihan bahan yang kemas.</li>
  <li><a href="/project/sutera-terrace/">Sutera Terrace Corner</a>, yang ruang tamunya kelihatan di atas: unit penjuru yang memanfaatkan kedudukan lotnya dengan kaca yang luas dan ruang tamu pelan terbuka. Reka bentuknya perlu kekal praktikal dan selesa dalam iklim tropika Malaysia.</li>
</ul>

<h2>Cara kami mereka bentuk rumah teres</h2>
<p>Di HIDI Lau Architect, kami mengkaji tapak, persekitaran, cara hidup anda, aliran antara ruang, cahaya semula jadi, pengudaraan, bahan dan kegunaan jangka panjang sebelum membentuk reka bentuk. Bagi rumah teres, kajian itu menentukan dari mana cahaya dan angin masuk, dan bagaimana ruang disusun dari depan ke belakang.</p>
<p>Lihat perkhidmatan <a href="/services/architectural-design/">reka bentuk seni bina</a> kami, atau <a href="/services/interior-design/">reka bentuk dalaman</a> jika anda mahu mengekalkan struktur dan mengubah bahagian dalam sahaja. Kenali kami di halaman <a href="/arkitek-johor-bahru/">Arkitek di Johor Bahru</a>.</p>

<h2>Soalan untuk dijawab sebelum bermula</h2>
<ul>
  <li>Adakah rumah anda unit tengah atau lot penjuru, dan ke arah mana bahagian depannya?</li>
  <li>Bilik mana yang gelap atau panas, dan pada waktu bila?</li>
  <li>Adakah halaman belakang atau telaga udara sudah dibumbungkan, dan adakah ia diluluskan?</li>
  <li>Adakah kerja anda menyentuh dinding yang dikongsi dengan jiran?</li>
  <li>Adakah anda mahu menambah ruang, atau mengekalkan struktur dan mengubah bahagian dalam?</li>
</ul>
<p>Untuk memahami lukisan yang akan anda terima, baca <a href="/blog/pelan-rumah-malaysia">Pelan Rumah di Malaysia</a>. Untuk kos reka bentuk, baca <a href="/blog/yuran-arkitek-malaysia">Yuran Arkitek di Malaysia</a>.</p>

<h2>Sumber</h2>
<ul>
  <li>Jabatan Perancangan Bandar dan Desa Semenanjung Malaysia (kini PLANMalaysia): <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2021-12/GP_Perumahan.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan Perumahan (2014)</a>, jadual 8.1 (saiz lot), 8.3 (lorong), 8.4 (anjakan) dan 8.8 (ketinggian).</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/GARIS%20PANDUAN%20PERUMAHAN_GP%20PERANCANGAN%20MBJB.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan: Perumahan</a>, PR 05 Rumah Teres.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Undang-Undang Kecil Bangunan Seragam 1984, dengan pindaan sehingga 2021</a>, undang-undang kecil 2, 31, 32, 39, 40 dan 86, Jabatan Kerajaan Tempatan, KPKT.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2019-06/1a.%20Uniform%20Building%20By-Laws%201984-K.GN_.5178_1984.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984 seperti yang diwartakan (G.N. 5178/1984)</a>, undang-undang kecil 2, 31, 32, 39, 40 dan 87, Jabatan Kerajaan Tempatan, KPKT.</li>
</ul>
<p><em>Panduan ini ialah maklumat umum, bukan nasihat undang-undang. Apa yang dibenarkan di lot anda bergantung pada geran tanah, rancangan tempatan dan garis panduan semasa majlis anda.</em></p>
`,
  },
  {
    id: "semi-d-house-malaysia",
    slug: "semi-d-house-malaysia",
    createdAt: "2026-12-28T15:10:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: suteraSideWindow,
    title: "Semi-D House in Malaysia: What It Is, the Lot Rules and How Much You Can Build",
    seoTitle: "Semi-D House in Malaysia: Meaning, Lot Size and Setbacks",
    excerpt:
      "A semi-D (rumah berkembar) is one of a pair of houses sharing one wall. How it differs from a terrace, cluster house and bungalow, the minimum lot size, the setbacks and how much you can build on each floor.",
    content: `
<h2>The short answer</h2>
<p>A semi-D, short for semi-detached house (<em>rumah semi-D</em> or <em>rumah berkembar</em>), is one of two houses built as a pair with one shared wall between them. The other three sides are open, so a semi-D can have windows and a garden along its side, which a terrace house in the middle of a row cannot.</p>
<ul>
  <li><strong>The lot:</strong> the national housing planning guideline sets a minimum lot of 40 by 65 feet (2,600 square feet) for a semi-D. Councils can set their own figures: Majlis Bandaraya Johor Bahru (MBJB) starts at 30 by 70 feet for a semi-D of two or three storeys.</li>
  <li><strong>The setbacks:</strong> 20 feet at the front, and 10 feet at the side and the back, in both guidelines.</li>
  <li><strong>What is left:</strong> on the smallest national lot, about 30 by 35 feet, or 1,050 square feet on each floor.</li>
  <li><strong>The shared wall:</strong> it is a party wall, so the by-laws set how thick it must be and who must agree before you open it.</li>
</ul>
<p>This guide covers landed semi-D and cluster houses in Peninsular Malaysia, with Johor Bahru as the example.</p>

<h2>Semi-D, terrace, cluster or bungalow: what is the difference?</h2>
<p>The difference is how many sides of the house touch a neighbour. The drawing shows the smallest lot the national guideline allows for each type, all at the same scale, with the setbacks taken off.</p>
<img src="/images/guides/semi-d-lot-comparison.svg" alt="Terrace, cluster, semi-D and bungalow lots drawn to the same scale, showing the setbacks and the space left for each house" width="720" height="1010" loading="lazy" />
<p><em>We drew this for the guide from the national guideline's figures for houses of two to three storeys (for the terrace house, the medium-cost type). It is not a plan of any project. The terrace figure is before the rear-lane rules.</em></p>
<ul>
  <li><strong>Terrace house:</strong> part of a row of at least three. A unit in the middle of the row has a neighbour on both sides. Our guide to <a href="/blog/double-storey-terrace-house-malaysia">double-storey terrace houses</a> covers its rules.</li>
  <li><strong>Cluster house (<em>rumah kluster</em>):</strong> a small group of joined houses, with at most four units in one cluster under the national guideline. In MBJB's sketch, each unit shares one side wall and its back wall, so only the front and one side are open.</li>
  <li><strong>Semi-D:</strong> one of a pair. One shared wall, with the front, one side and the back open.</li>
  <li><strong>Bungalow:</strong> a detached house with all four sides open. See our guide to <a href="/blog/bungalow-house-design-malaysia">bungalow house design</a>.</li>
</ul>
<p>From outside, a cluster house can look much like a semi-D. To tell them apart, look at the back: a semi-D has its own back garden, while a cluster house of this kind has another house behind its back wall.</p>

<h2>How big must a semi-D lot be?</h2>
<h3>National guideline</h3>
<ul>
  <li><strong>Semi-D:</strong> at least 12.2 by 19.8 metres (40 by 65 feet), with a floor area of at least 97.5 square metres (1,050 square feet).</li>
  <li><strong>Cluster house:</strong> at least 9.1 by 16.8 metres (30 by 55 feet) for two to three storeys, or 12.2 by 15 metres (40 by 50 feet) for one storey.</li>
</ul>
<h3>Johor Bahru (MBJB)</h3>
<ul>
  <li><strong>Semi-D or cluster house of two or three storeys:</strong> 30 by 70 feet, or 40 by 70 feet for a lot beside a road reserve.</li>
  <li><strong>Semi-D or cluster house of one storey:</strong> 35 by 70 feet, or 45 by 70 feet beside a road reserve.</li>
  <li><strong>Smallest floor area:</strong> 1,000 square feet for a semi-D and 1,250 square feet for a cluster house, each with at least three bedrooms.</li>
</ul>
<p>MBJB also lists smaller semi-D lots, but only where a lot is being divided among family members. These are the planning minimums for new lots. The size of your own lot is on your land title.</p>

<h2>Setbacks: how close to the boundary can you build?</h2>
<p>For a semi-D, the national guideline asks for at least:</p>
<ul>
  <li><strong>Front:</strong> 6.1 metres (20 feet), with the front end of the car porch at least 3.05 metres (10 feet) from the boundary.</li>
  <li><strong>Side and back:</strong> 3.0 metres (10 feet) from the wall to the boundary, and 2.0 metres (6.5 feet) from the edge of the roof.</li>
  <li><strong>Corner lot:</strong> 6.1 metres (20 feet) from the wall on the side that faces a road.</li>
</ul>
<p>MBJB uses the same 20 feet at the front and on a side facing a road, and the same 10 feet at the side and the back. Both guidelines allow up to three storeys.</p>

<h2>How much can you build on a semi-D lot?</h2>
<p>Take the setbacks off the lot and you get the largest footprint for each floor. There is only one side setback to take off, because the other side is the shared wall.</p>
<ul>
  <li><strong>National minimum lot, 40 by 65 feet:</strong> 30 feet wide by 35 feet deep, or 1,050 square feet on each floor.</li>
  <li><strong>MBJB two-storey lot, 30 by 70 feet:</strong> 20 feet wide by 40 feet deep, or 800 square feet on each floor.</li>
</ul>
<p>So a wider lot matters more than a deeper one. Ten more feet of width on the 40 by 65 foot lot adds 350 square feet to each floor, while ten more feet of depth adds 300, and the extra width goes to the rooms that face the garden. These sums come before your council's other conditions.</p>

<h2>The shared wall: what the by-laws say</h2>
<ul>
  <li><strong>Thickness:</strong> under the Uniform Building By-Laws 1984, a party wall should generally be at least 200 millimetres thick in solid masonry. The text as amended in 2021 also accepts other materials that meet the fire and structural rules and a sound rating of at least STC 50. STC measures how much noise a wall stops.</li>
  <li><strong>Openings:</strong> any opening in the party wall needs the written consent of the owners of the properties concerned.</li>
  <li><strong>Works next to it:</strong> for works on a semi-D or cluster house that involve the shared structure, MBJB asks for your neighbour's acknowledgement. Our <a href="/blog/house-extension-malaysia">house extension guide</a> lists what else councils ask for.</li>
</ul>
<p>There is one more rule for larger semi-Ds. If the roof area is 100 square metres or more, the by-laws ask for a rainwater collection and reuse system (SPAH), and it must be shown on the building plans.</p>

<h2>Design ideas for a semi-D</h2>
<h3>Give the open side to the rooms you use most</h3>
<p>The open side is what you pay for in a semi-D. Put the living, dining and family rooms along it, with wide windows or sliding doors to the garden, instead of using it only as a passage to the back.</p>
<h3>Put the quiet work on the shared wall</h3>
<p>Stairs, bathrooms, store rooms and built-in wardrobes need less daylight. Placed along the shared wall, they also put some distance between your bedrooms and your neighbour's.</p>
<h3>Let air cross from side to back</h3>
<p>With three open sides, most rooms can have windows on two walls. Openings on two sides let the breeze pass through the room instead of stopping in it.</p>
<h3>Shade the side that takes the sun</h3>
<p>Check which way the open side faces before you fix the window sizes. A side that faces west takes the afternoon sun and needs deeper roof edges, screens or planting.</p>

<h2>How we would start on your semi-D</h2>
<p>HIDI Lau Architect takes on structural renovations, additions and interior work for landed homes, including semi-detached homes. Before we shape a design, we study the site, the surrounding environment, the way you live, the flow between spaces, natural light, ventilation, materials and long-term use.</p>
<p>The room pictured above is from <a href="/project/sutera-terrace/">Sutera Terrace Corner</a> in Johor Bahru. It is a corner terrace house, not a semi-D, but the question was a similar one: how to make the most of a house with one open side. The answer was expansive glazing and open-plan living areas that stay practical and comfortable in Malaysia's tropical climate.</p>

<h2>Questions to settle before you buy, rebuild or extend</h2>
<ul>
  <li>What are the width and depth of the lot on the land title?</li>
  <li>Which way does the open side face?</li>
  <li>Has the side or the back already been extended into the setback, and was it approved?</li>
  <li>Is it a semi-D or a cluster house? Is there another house behind the back wall?</li>
  <li>Will you renovate inside, extend, or rebuild? Our <a href="/blog/house-renovation-malaysia">house renovation guide</a> shows which works need full plans.</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Jabatan Perancangan Bandar dan Desa Semenanjung Malaysia (now PLANMalaysia): <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2021-12/GP_Perumahan.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan Perumahan (2014)</a>, sections 8.2.1 (lot size, table 8.1), 8.2.4 (setbacks, tables 8.4 to 8.6) and 8.2.5 (height, table 8.8), and table 8.9 (units in a cluster).</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/GARIS%20PANDUAN%20PERUMAHAN_GP%20PERANCANGAN%20MBJB.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan: Perumahan</a>, PR 03 Rumah Berkembar and PR 04 Rumah Kluster.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984, incorporating amendments up to 2021</a>, by-laws 2, 10 and 86, Local Government Department, KPKT.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2019-06/1a.%20Uniform%20Building%20By-Laws%201984-K.GN_.5178_1984.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984 as gazetted (G.N. 5178/1984)</a>, by-laws 2, 86 and 87, Local Government Department, KPKT.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-01/Garispanduan%20UBT%20kecil.pdf" target="_blank" rel="noopener noreferrer">Kerja-kerja Kecil Rumah Kediaman, Permohonan Kelulusan Ubahan Tambahan</a> (updated 2016), condition 1.9.</li>
</ul>
<p><em>This guide is general information, not legal advice. What your lot allows depends on your land title, the local plan and your council's current guideline.</em></p>
`,
  },
  {
    id: "pelan-rumah-malaysia",
    slug: "pelan-rumah-malaysia",
    createdAt: "2026-12-28T00:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: courtyardHouse,
    lang: "ms",
    title: "Pelan Rumah di Malaysia: Isi Set Pelan, Cara Membacanya dan Saiz Bilik Minimum",
    seoTitle: "Pelan Rumah: Contoh, Cara Baca dan Saiz Bilik Minimum",
    excerpt:
      "Pelan rumah untuk kelulusan majlis bukan sekadar pelan lantai. Ia satu set lukisan: pelan tapak, pelan lantai, keratan dan tampak. Panduan ini menunjukkan cara membaca setiap satu, saiz bilik minimum yang perlu disemak dan bagaimana pelan rumah dilukis.",
    content: `
<h2>Jawapan ringkas</h2>
<p>Pelan rumah ialah satu set lukisan berskala yang menerangkan rumah anda sebelum ia dibina. Untuk kelulusan majlis, set pelan bangunan biasanya mengandungi:</p>
<ul>
  <li><strong>Pelan tapak:</strong> kedudukan rumah di atas lot anda.</li>
  <li><strong>Pelan lantai:</strong> susunan dan ukuran bilik bagi setiap tingkat.</li>
  <li><strong>Pelan keratan:</strong> rumah yang "dipotong" dari atas ke bawah untuk menunjukkan ketinggian dan binaannya.</li>
  <li><strong>Pelan tampak (<em>elevation</em>):</strong> rupa rumah dari depan, belakang dan sisi.</li>
</ul>
<p>Sesiapa pun boleh melakar idea rumahnya sendiri. Pelan yang dikemukakan kepada majlis pula mesti datang daripada orang yang berkelayakan. Panduan ini untuk rumah di Semenanjung Malaysia.</p>

<h2>Contoh pelan lantai rumah dan cara membacanya</h2>
<p>Pelan lantai ialah pandangan dari atas, seolah-olah bumbung rumah telah diangkat. Contoh di bawah ialah rumah setingkat dengan tiga bilik tidur dan dua bilik air, berukuran 12 × 9 meter.</p>
<img src="/images/guides/contoh-pelan-rumah.svg" alt="Contoh pelan lantai rumah setingkat 3 bilik tidur dan 2 bilik air, 12 × 9 meter, dengan tujuh nombor penunjuk" width="1060" height="930" loading="lazy" />
<p><em>Lukisan ini dibuat untuk panduan ini sahaja. Ia bukan pelan projek kami dan tidak boleh digunakan untuk permohonan majlis.</em></p>
<p>Baca pelan mengikut nombor:</p>
<ol>
  <li><strong>Nama dan ukuran bilik.</strong> Setiap ruang dinamakan mengikut kegunaannya. Darabkan panjang dengan lebar untuk mendapat keluasan: 3.5 × 4.0 meter ialah 14 meter persegi.</li>
  <li><strong>Garis ukuran.</strong> Ukuran bahagian mesti sama dengan ukuran penuh: 5.0 + 3.5 + 3.5 = 12.0 meter.</li>
  <li><strong>Dinding.</strong> Dalam contoh ini, garis tebal ialah dinding luar dan garis yang lebih nipis ialah dinding dalam.</li>
  <li><strong>Pintu.</strong> Lengkung menunjukkan arah daun pintu dibuka. Pastikan ia tidak berlanggar dengan perabot atau pintu lain.</li>
  <li><strong>Tingkap.</strong> Lihat bilik mana yang mendapat cahaya, dan dari arah mana.</li>
  <li><strong>Arah utara.</strong> Ia membantu anda menjangka bilik yang menerima matahari pagi (timur) dan petang (barat).</li>
  <li><strong>Skala.</strong> Pada skala 1:100, 1 cm di atas kertas bersamaan 1 meter di tapak.</li>
</ol>

<h2>Apa yang ada dalam set pelan rumah untuk majlis?</h2>
<p>Undang-undang kecil 10 dalam Undang-Undang Kecil Bangunan Seragam 1984 (UBBL) menyenaraikan perkara yang perlu ditunjukkan dalam pelan bangunan. Antaranya:</p>
<h3>Pelan tapak</h3>
<p>Nombor lot, jalan masuk, jarak rumah dari sempadan, paras tanah sedia ada dan yang dicadangkan, serta aliran saliran. Bagi banglo dan rumah berkembar dengan keluasan bumbung 100 meter persegi atau lebih, sistem pengumpulan dan penggunaan semula air hujan (SPAH) juga perlu ditunjukkan.</p>
<h3>Pelan lantai</h3>
<p>Satu pelan bagi setiap tingkat, melainkan tingkat itu serupa. Ia menunjukkan ukuran bangunan dan bilik, ketebalan dinding, bukaan pintu dan tingkap, serta nama dan kegunaan setiap bilik.</p>
<h3>Pelan keratan</h3>
<p>Asas, dinding, lantai, tangga, rasuk dan bumbung, bersama tinggi setiap tingkat dan bahan yang digunakan.</p>
<h3>Pelan tampak</h3>
<p>Bahagian depan, belakang dan sisi rumah, termasuk bahan dinding, tingkap dan bumbung.</p>
<p>UBBL menetapkan skala pelan tapak tidak kurang daripada 1:1000, dan pelan bangunan am yang lain biasanya tidak kurang daripada 1:100. Majlis boleh menambah keperluannya sendiri. Majlis Daerah Kampar, misalnya, turut meminta pelan kunci, pelan lokasi dan pelan bumbung, serta arah utara dan kiblat pada pelan tapak. Majlis Bandaraya Diraja Klang meminta satu set lukisan perspektif.</p>

<h2>Saiz bilik minimum yang perlu disemak</h2>
<p>Sebelum anda jatuh hati pada sesuatu pelan, bandingkan ukurannya dengan had minimum UBBL bagi bangunan kediaman:</p>
<ul>
  <li><strong>Bilik kediaman pertama:</strong> 11 meter persegi (kira-kira 118 kaki persegi).</li>
  <li><strong>Bilik kediaman kedua:</strong> 9.3 meter persegi (kira-kira 100 kaki persegi).</li>
  <li><strong>Bilik kediaman lain:</strong> 6.5 meter persegi setiap satu (kira-kira 70 kaki persegi).</li>
  <li><strong>Lebar setiap bilik kediaman:</strong> 2 meter.</li>
  <li><strong>Dapur:</strong> 4.5 meter persegi, dengan lebar 1.5 meter.</li>
  <li><strong>Bilik mandi yang mempunyai tandas:</strong> 2 meter persegi, dengan lebar 0.75 meter.</li>
  <li><strong>Tinggi:</strong> 2.5 meter bagi bilik kediaman dan bilik tidur, 2.25 meter bagi dapur, 2 meter bagi bilik mandi.</li>
</ul>
<p>Tingkap pun ada hadnya. Bagi bilik yang bergantung pada cahaya dan udara semula jadi, jumlah keluasan tingkap mesti sekurang-kurangnya 10% daripada keluasan lega lantai, dan sekurang-kurangnya separuh daripada itu boleh dibuka. Bilik seluas 12 meter persegi, contohnya, perlukan tingkap 1.2 meter persegi, dengan 0.6 meter persegi yang boleh dibuka.</p>
<p>Ini had minimum, bukan saiz yang selesa. Lukiskan katil, almari dan ruang berjalan di atas pelan sebelum anda bersetuju. Majlis anda juga mungkin mempunyai syarat tambahan.</p>

<h2>Cara lukis pelan rumah: daripada idea hingga pelan majlis</h2>
<p>Di HIDI Lau Architect, pelan lantai bukan perkara pertama yang dilukis. Ia lahir daripada proses <a href="/services/architectural-design/">reka bentuk seni bina</a> kami:</p>
<ol>
  <li>analisis tapak dan kebolehlaksanaan reka bentuk;</li>
  <li>perancangan ruang dan susun atur;</li>
  <li>hala tuju konsep reka bentuk;</li>
  <li>pelan lantai dan pandangan sisi (<em>elevation</em>);</li>
  <li>penambahbaikan reka bentuk berdasarkan maklum balas anda;</li>
  <li>pemilihan bahan dan fasad;</li>
  <li>perancangan fungsi untuk kegunaan harian;</li>
  <li>penyelarasan antara reka bentuk, struktur dan keperluan pihak berkuasa.</li>
</ol>
<p>Foto di atas menunjukkan sebab tapak didahulukan. <a href="/project/courtyard-house/">The Courtyard House</a> di Johor Bahru direka di sekeliling halaman tengah. Halaman itu membawa cahaya semula jadi dan pengudaraan silang jauh ke dalam ruang kediaman, sambil mengekalkan privasi. Keputusan seperti ini dibuat pada pelan, sebelum fasad dan kemasan dipilih.</p>

<h2>Siapa yang boleh mengemukakan pelan rumah?</h2>
<p>Di bawah seksyen 70 Akta Jalan, Parit dan Bangunan 1974 (Akta 133), anda perlukan kebenaran bertulis majlis sebelum mendirikan bangunan. Pelan dikemukakan oleh orang yang berkelayakan: arkitek profesional, jurutera profesional atau pelukis pelan bangunan berdaftar.</p>
<p>Pelukis pelan bangunan berdaftar terhad kepada bangunan sehingga dua tingkat dengan jumlah keluasan lantai tidak melebihi 300 meter persegi. Lihat perbandingannya dalam panduan <a href="/blog/pelukis-pelan-vs-architect-malaysia" hreflang="en">Pelukis Pelan or Architect?</a> (dalam bahasa Inggeris).</p>

<h2>Bolehkah guna pelan rumah siap dari internet?</h2>
<p>Boleh sebagai idea, tetapi bukan sebagai pelan untuk dibina terus. Pelan siap tidak tahu nombor lot, sempadan, paras tanah, jalan masuk atau saliran anda, sedangkan semua itu perlu ada pada pelan tapak. Ia juga masih perlu disesuaikan dan dikemukakan oleh orang yang berkelayakan.</p>
<p>Cara terbaik menggunakannya: simpan dua atau tiga pelan yang anda suka, tandakan apa yang menarik dan apa yang tidak, kemudian bawa kepada arkitek anda.</p>
<p>Untuk mengubah rumah sedia ada, pelannya berbeza sedikit. UBBL menghendaki bahagian yang akan dirobohkan ditunjukkan dengan garisan bertitik. Baca panduan <a href="/blog/renovate-rumah-malaysia">Renovate Rumah di Malaysia</a>, atau <a href="/blog/rumah-teres-2-tingkat-malaysia">Rumah Teres 2 Tingkat</a> jika lot anda sempit.</p>

<h2>Soalan untuk dijawab sebelum pelan dilukis</h2>
<ul>
  <li>Berapa orang akan tinggal di rumah ini sekarang, dan dalam sepuluh tahun lagi?</li>
  <li>Perlukah bilik tidur dan bilik air di tingkat bawah untuk ibu bapa?</li>
  <li>Adakah anda perlukan dapur basah dan dapur kering yang berasingan?</li>
  <li>Berapa buah kereta, dan di mana pintu masuk utama?</li>
  <li>Ruang mana yang perlu terbuka, dan ruang mana yang perlu privasi?</li>
</ul>
<p>Jika anda sudah ada tanah, semak dahulu kelulusan yang diperlukan dalam <a href="/blog/bina-rumah-atas-tanah-sendiri">Bina Rumah Atas Tanah Sendiri</a>. Untuk memahami kos reka bentuk, baca <a href="/blog/yuran-arkitek-malaysia">Yuran Arkitek di Malaysia</a>. Kenali kami di halaman <a href="/arkitek-johor-bahru/">Arkitek di Johor Bahru</a>.</p>

<h2>Sumber</h2>
<ul>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Undang-Undang Kecil Bangunan Seragam 1984</a>, undang-undang kecil 9, 10, 14, 39, 41, 42, 43 dan 44, Jabatan Kerajaan Tempatan, KPKT.</li>
  <li>Undang-undang Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Akta Jalan, Parit dan Bangunan 1974 (Akta 133)</a>, seksyen 3 dan 70, Jabatan Peguam Negara.</li>
  <li>Lembaga Arkitek Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Akta Arkitek 1967</a>, seksyen 24.</li>
  <li>Majlis Daerah Kampar: <a href="https://www.mdkampar.gov.my/images/Muat-Turun/Kejuruteraan/Bangunan/3.1-checklist-PB.pdf" target="_blank" rel="noopener noreferrer">senarai semak pelan bangunan</a>.</li>
  <li>Majlis Bandaraya Diraja Klang: <a href="https://www.mbdk.gov.my/sites/default/files/media/document/2024-04/1.%20SENARAI%20SEMAK%20PERMOHONAN%20PELAN%20ATAU%20PINDAAN%20PELAN%20BANGUNAN.pdf" target="_blank" rel="noopener noreferrer">senarai semak permohonan pelan bangunan</a>.</li>
</ul>
<p><em>Panduan ini ialah maklumat umum, bukan nasihat undang-undang. Pelan yang diperlukan bergantung pada lot anda, jenis rumah dan peraturan semasa majlis anda.</em></p>
`,
  },
  {
    id: "renovate-rumah-malaysia",
    slug: "renovate-rumah-malaysia",
    createdAt: "2026-12-23T14:30:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: iconicTerrace,
    lang: "ms",
    alternates: [
      { lang: "en", path: "/blog/house-renovation-malaysia" },
      { lang: "zh", path: "/blog/zhuangxiu-malaysia" },
    ],
    title: "Renovate Rumah di Malaysia: Permit yang Diperlukan dan Bila Perlu Arkitek",
    seoTitle: "Renovate Rumah di Malaysia: Permit, Pelan dan Dokumen",
    excerpt:
      "Sebelum renovate rumah, anda biasanya perlukan kebenaran majlis. Kerja kecil memadai dengan permit; tambahan ruang dan perubahan struktur perlukan pelan yang dikemukakan oleh arkitek atau orang utama yang mengemukakan yang lain, serta CCC apabila siap.",
    content: `
<h2>Jawapan ringkas</h2>
<p>Sebelum renovate rumah di Malaysia, anda biasanya perlu mendapatkan kebenaran pihak berkuasa tempatan (majlis) dahulu. Jenis kebenaran bergantung pada apa yang anda ubah:</p>
<ul>
  <li><strong>Kerja kecil yang tidak mengusik struktur</strong>, seperti menukar kemasan lantai atau bumbung, pintu dan tingkap, biasanya memadai dengan permit kerja kecil.</li>
  <li><strong>Tambahan ruang dan perubahan struktur</strong>, seperti menyambung rumah, menambah loteng, membina semula bumbung atau merobohkan sebahagian rumah, perlukan pelan yang diluluskan. Pelan itu dikemukakan oleh arkitek atau orang utama yang mengemukakan (PSP) yang lain, dan kerja berakhir dengan Perakuan Siap dan Pematuhan (CCC).</li>
</ul>
<p>Setiap majlis menetapkan sempadannya sendiri, jadi semak senarai majlis anda sebelum mengupah kontraktor. Panduan ini untuk rumah atas tanah (teres, berkembar dan banglo) di Semenanjung Malaysia. Panduan ini juga ada dalam <a href="/blog/house-renovation-malaysia" hreflang="en">bahasa Inggeris</a> dan <a href="/blog/zhuangxiu-malaysia" hreflang="zh">bahasa Cina</a>.</p>

<h2>Perlukah permit untuk renovate rumah?</h2>
<p>Ya, bagi kebanyakan kerja. Seksyen 70(1) Akta Jalan, Parit dan Bangunan 1974 (Akta 133) melarang sesiapa mendirikan bangunan tanpa kebenaran bertulis terlebih dahulu daripada pihak berkuasa tempatan. Di bawah seksyen 70(16), menambah atau mengubah bangunan sedia ada juga dikira "mendirikan bangunan" jika ia melibatkan asas baharu, atau struktur atas atau bumbung yang baharu, sebahagiannya baharu atau lebih besar di atas dinding atau asas sedia ada.</p>
<p>Majlis memakai peruntukan ini untuk kerja ubah suai. Majlis Bandaraya Petaling Jaya (MBPJ), misalnya, menyatakan bahawa tambahan atau ubah suai tanpa kebenaran majlis, atau yang tidak mengikut pelan yang diluluskan, melanggar seksyen 70.</p>

<h2>Tiga kategori kerja ubahsuai rumah</h2>
<p>Nama permit berbeza antara majlis, tetapi coraknya hampir sama. Panduan ubah suai Majlis Daerah Sabak Bernam (MDSB) ialah contoh yang jelas:</p>
<ol>
  <li><strong>Kategori A, Permit Binaan Sementara.</strong> Kerja minimum seperti mengecat, siling berpanel, gril siap dari kilang, menukar pintu atau tingkap, serta jubin lantai atau dinding yang tidak melebihi 6.5 meter persegi.</li>
  <li><strong>Kategori B, Permit Pelan 24 Jam.</strong> Kerja seperti mengubah suai atau membaiki pagar dan tembok sedia ada, longkang, kemasan yang mengubah fasad, sistem perpaipan, aksesori sanitari, kabinet bina dalam dan jubin melebihi 6.5 meter persegi.</li>
  <li><strong>Kategori C, pelan lulus OSC dan CCC.</strong> Kerja seperti tambahan ruang melebihi 6.5 meter persegi, loteng atau lantai mezanin, meroboh dan membina semula sebahagian rumah, membuat atau membina semula bumbung, membina pagar tembok, dan apa-apa perubahan yang menjejaskan atau mungkin menjejaskan susunan parit dan kebersihan.</li>
</ol>
<p>MBPJ membuat pembahagian yang serupa. Pemilik rumah boleh memohon sendiri permit bagi kerja yang tidak mengubah struktur, seperti kemasan bumbung, lantai, pintu atau tingkap. Kerja yang menambah struktur sedia ada pula perlukan kelulusan pelan tambahan dan perubahan.</p>
<p>Ada majlis yang lebih ketat. Perbadanan Putrajaya tidak membenarkan ubah suai yang mengubah fasad rumah. Struktur tambahan yang dibenarkan hanyalah pergola kayu berbumbung polikarbonat.</p>
<p><strong>Kerja di dalam rumah pun mungkin perlukan permit.</strong> Kabinet bina dalam, paip dan aksesori sanitari berada dalam kategori B di Sabak Bernam. Takrifan ubah suai Putrajaya pula merangkumi kemasan dalaman serta perubahan paip dan pendawaian.</p>

<h2>Dokumen yang perlu disediakan</h2>
<p>MDSB menyenaraikan dokumen mengikut kategori, dan senarai itu memberi gambaran yang baik tentang apa yang akan diminta:</p>
<ul>
  <li><strong>Semua kategori:</strong> pelan lakar, salinan geran atau dokumen jual beli rumah, salinan cukai pintu dan CCC, serta bayaran yuran.</li>
  <li><strong>Kategori B dan C:</strong> tambah surat kebenaran jiran sebelah dan gambar rumah sedia ada.</li>
  <li><strong>Kategori C sahaja:</strong> tambah pelan arkitek dan pelan konkrit bertulang (pelan RC).</li>
</ul>
<h3>Renovate rumah di Johor Bahru (MBJB)</h3>
<p>Di Johor Bahru, ubah suai kecil dimohon sebagai <em>Permohonan Pelan Permit (Kerja Ubahsuai Kecil)</em> kepada Majlis Bandaraya Johor Bahru melalui OSC 3.0 Plus Online. Antara yang diminta dalam senarai semaknya:</p>
<ul>
  <li>pelan yang ditandatangani oleh pemilik dan oleh arkitek, pelukis pelan berdaftar atau jurutera perunding, dengan cop praktis mereka;</li>
  <li>surat permohonan rasmi;</li>
  <li>salinan cukai harta dan cukai tanah terkini, serta geran tanah;</li>
  <li>gambar tapak berwarna;</li>
  <li>salinan CCC atau CFO (perakuan kelayakan menduduki) rumah.</li>
</ul>
<p>Maknanya, di Johor Bahru, ubah suai kecil pun bermula dengan pelan yang ditandatangani oleh orang yang berkelayakan.</p>

<h2>Renovate rumah teres: jiran, dinding kongsi dan struktur</h2>
<p>Rumah teres berkongsi dinding dengan rumah sebelah, jadi beberapa perkara perlu diselesaikan lebih awal:</p>
<ul>
  <li><strong>Surat jiran.</strong> Putrajaya meminta surat tiada halangan daripada jiran jika kerja melibatkan bahagian rumah yang bersempadan dengan rumah mereka. MDSB meminta surat kebenaran jiran bagi kategori B dan C.</li>
  <li><strong>Dinding kongsi (<em>party wall</em>).</strong> Di Putrajaya, kerja yang memecahkan dinding ini perlu disertakan dengan surat kelulusan pelan kebombaan daripada Jabatan Bomba dan Penyelamat Malaysia.</li>
  <li><strong>Pelan struktur.</strong> Putrajaya meminta pelan dan kiraan struktur yang disahkan oleh jurutera struktur berdaftar jika kerja melibatkan konkrit bertulang atau mengubah struktur asal.</li>
  <li><strong>Kebenaran merancang.</strong> MBPJ menyatakan bahawa jika kerja itu melibatkan isu perancangan, kebenaran merancang mesti diluluskan dahulu.</li>
</ul>
<p>Untuk peraturan lot dan idea reka bentuk, baca panduan <a href="/blog/rumah-teres-2-tingkat-malaysia">rumah teres 2 tingkat</a> dan <a href="/blog/house-extension-malaysia" hreflang="en">sambungan rumah</a> kami (yang kedua dalam bahasa Inggeris).</p>

<h2>Bila anda perlukan arkitek?</h2>
<p>Apabila kerja memerlukan pelan yang diluluskan, seksyen 70(2) Akta 133 dan Undang-Undang Kecil Bangunan Seragam 1984 (UBBL) menghendaki pelan itu dikemukakan oleh PSP atau orang yang mengemukakan, iaitu arkitek profesional, jurutera profesional atau pelukis pelan bangunan berdaftar. Kontraktor semata-mata tidak termasuk dalam senarai ini. MBPJ menasihatkan pemilik rumah melantik perunding untuk mengemukakan permohonan sebelum apa-apa kerja bangunan bermula.</p>

<h2>Urutan kerja, dari pelan hingga siap</h2>
<p>Berdasarkan carta proses dalam panduan MDSB, kerja ubah suai yang teratur berjalan begini:</p>
<ol>
  <li>Lakar cadangan kasar dan tetapkan bajet, kemudian rujuk garis panduan majlis atau perunding.</li>
  <li>Lantik perunding untuk menyediakan lukisan. Di Sabak Bernam, langkah ini pilihan bagi kategori A dan B.</li>
  <li>Jelaskan yuran dan dapatkan permit atau kelulusan pelan.</li>
  <li>Lantik kontraktor yang berdaftar dengan CIDB (Lembaga Pembangunan Industri Pembinaan) dan tandatangani kontrak kerja ubah suai.</li>
  <li>Bagi kategori C, perunding mengemukakan notis mula kerja kepada majlis sebelum kontraktor bermula.</li>
  <li>Pamerkan permit atau kelulusan di tapak sepanjang kerja berjalan.</li>
  <li>Bagi kategori C, PSP mengeluarkan CCC apabila kerja siap.</li>
</ol>
<p>CCC dikeluarkan oleh PSP yang menyelia kerja, bukan oleh majlis. Baca lebih lanjut dalam <a href="/blog/certificate-of-completion-and-compliance-malaysia" hreflang="en">panduan CCC kami</a> (dalam bahasa Inggeris).</p>

<h2>Apa jadi jika renovate rumah tanpa permit?</h2>
<ul>
  <li><strong>Denda dan perintah mahkamah.</strong> Di bawah seksyen 70(11) Akta 133, mengubah bangunan tanpa kebenaran bertulis terlebih dahulu ialah kesalahan yang boleh didenda sehingga RM25,000. Atas permohonan majlis, Mahkamah Majistret akan memerintahkan bangunan itu diubah atau dirobohkan.</li>
  <li><strong>Bayaran berganda.</strong> Jika tiada kes dibawa ke mahkamah dan pelan dikemukakan kemudian, seksyen 70(14) menghendaki bayaran lima hingga dua puluh kali ganda fi biasa sebelum majlis menerima pelan itu.</li>
</ul>

<h2>Cara kami mengendalikan ubah suai rumah</h2>
<p>HIDI Lau Architect mengendalikan ubah suai struktur, tambahan seni bina dan perubahan ruang dalaman bagi rumah atas tanah, termasuk banglo, rumah berkembar dan rumah teres. Foto di atas ialah <a href="/project/iconic-terrace/">The Iconic Terrace</a> di Johor Bahru, sebuah rumah teres yang kami ubah menjadi kediaman moden dengan fasad yang tersendiri. Seni bina, fasad dan reka bentuk dalamannya direka oleh studio kami.</p>
<p>Kerja <a href="/services/authority-submissions/">penyerahan pelan kepada pihak berkuasa</a> kami berjalan seiring dengan reka bentuk:</p>
<ul>
  <li>menyediakan lukisan untuk penyerahan;</li>
  <li>menyelaras perunding lain yang berkaitan;</li>
  <li>berurusan dengan majlis apabila perlu;</li>
  <li>membuat susulan dan pindaan apabila diperlukan.</li>
</ul>
<p>Dengan cara ini, keperluan majlis diambil kira sejak peringkat reka bentuk. Kenali kami di halaman <a href="/arkitek-johor-bahru/">Arkitek di Johor Bahru</a>, dan lihat cara fi arkitek dikira dalam <a href="/blog/yuran-arkitek-malaysia">Yuran Arkitek di Malaysia</a>. Jika anda mahu membina rumah baharu, baca <a href="/blog/bina-rumah-atas-tanah-sendiri">Bina Rumah Atas Tanah Sendiri</a> dan <a href="/blog/pelan-rumah-malaysia">panduan pelan rumah</a> kami.</p>

<h2>Soalan untuk diselesaikan sebelum renovate</h2>
<ul>
  <li>Adakah kerja ini menambah ruang lantai, atau mengusik struktur, bumbung, fasad atau dinding yang dikongsi dengan jiran?</li>
  <li>Permit atau kelulusan apa yang diminta oleh majlis saya untuk kerja ini?</li>
  <li>Siapa yang menyediakan dan menandatangani pelan, dan siapa yang mengemukakannya?</li>
  <li>Adakah kerja ini perlukan CCC apabila siap?</li>
</ul>

<h2>Sumber</h2>
<ul>
  <li>Undang-undang Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Akta Jalan, Parit dan Bangunan 1974 (Akta 133)</a>, seksyen 1, 3 dan 70, Jabatan Peguam Negara. Seksyen 70 juga diterbitkan oleh <a href="https://www.hba.org.my/laws/street/partV.htm" target="_blank" rel="noopener noreferrer">Persatuan Pembeli Rumah Kebangsaan (HBA)</a>.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Undang-Undang Kecil Bangunan Seragam 1984</a>, undang-undang kecil 2 dan 3, Jabatan Kerajaan Tempatan, KPKT.</li>
  <li>Majlis Bandaraya Petaling Jaya: <a href="https://www.mbpj.gov.my/en/node/1344" target="_blank" rel="noopener noreferrer">soalan lazim Jabatan Kawalan Bangunan</a>.</li>
  <li>Majlis Daerah Sabak Bernam: <a href="https://www.mdsb.gov.my/images/panduan-ubah-suai-bangunan-mdsb/buku_ubah_suai_bangunan_mdsb_.pdf" target="_blank" rel="noopener noreferrer">Panduan Ubah Suai Bangunan</a>.</li>
  <li>Perbadanan Putrajaya: <a href="https://www.ppj.gov.my/storage/prosedur/164/164.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Kerja-Kerja Kecil dan Ubahsuai Bangunan Kediaman</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-01/Borang%20Senarai%20Semak%20Permohonan%20Pelan%20Permit%20(Kerja%20Ubahsuaian%20Kecil)%20-MBJBOSCUTP2_14_Dec2022%20(1).pdf" target="_blank" rel="noopener noreferrer">senarai semak permohonan pelan permit (kerja ubahsuai kecil)</a>.</li>
  <li>Jabatan Kerajaan Tempatan, KPKT: <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Soalan lazim Perakuan Siap dan Pematuhan (CCC)</a>.</li>
</ul>
<p><em>Panduan ini ialah maklumat umum, bukan nasihat undang-undang. Apa yang diperlukan untuk ubah suai anda bergantung pada rumah anda, jenis kerja dan peraturan semasa majlis anda.</em></p>
`,
  },
  {
    id: "zhuangxiu-malaysia",
    slug: "zhuangxiu-malaysia",
    createdAt: "2026-12-22T13:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: iconicTerrace,
    lang: "zh",
    alternates: [
      { lang: "en", path: "/blog/house-renovation-malaysia" },
      { lang: "ms", path: "/blog/renovate-rumah-malaysia" },
    ],
    title: "马来西亚房屋装修指南：哪些工程要申请准证，什么时候需要建筑师",
    seoTitle: "马来西亚房屋装修指南：准证、图则与建筑师",
    excerpt:
      "在马来西亚装修房子，动工前通常要先得到地方政府批准。小工程申请小型工程准证；扩建和结构改动要由建筑师或其他主要提交人呈交图则，完工后还要有CCC。",
    content: `
<h2>先说答案</h2>
<p>在马来西亚装修房子，动工前通常要先得到地方政府（市政厅、市议会或县议会）的批准。要办哪一种手续，看您改动什么：</p>
<ul>
  <li><strong>不动结构的小工程</strong>，例如更换地板或屋顶的饰面、门或窗，通常申请小型工程准证（<em>permit kerja kecil</em>）。</li>
  <li><strong>扩建和结构改动</strong>，例如增加楼面面积、加建阁楼或夹层、重做屋顶、拆除并重建部分房屋，需要先批准图则。图则由建筑师或其他主要提交人（PSP）呈交，完工后还要有完工及合格证书（CCC）。</li>
</ul>
<p>每个地方政府的分界线不一样，所以请先查清楚您所在地方政府的清单，再聘请装修承包商。本指南适用于马来西亚半岛的有地住宅：排屋、半独立式洋房和独立式洋房。英文版：<a href="/blog/house-renovation-malaysia" hreflang="en">House Renovation in Malaysia</a>；马来文版：<a href="/blog/renovate-rumah-malaysia" hreflang="ms">Renovate Rumah di Malaysia</a>。</p>

<h2>法律怎么说</h2>
<p>根据《1974年道路、沟渠及建筑物法令》（第133号法令）第70(1)条，没有地方政府事先的书面批准，任何人都不可以兴建建筑物。扩建也算“兴建”：第70(16)条列明，加建或更改现有建筑物时，如果涉及新的地基，或在现有的墙或地基上做新的、部分新的或更大的上层结构或屋顶，就视为兴建建筑物。</p>
<p>地方政府也把这条法律用在装修上。例如，八打灵再也市政厅（MBPJ）说明，没有事先得到批准的加建或装修，或没有按照已批准图则施工的工程，都违反第70条。</p>

<h2>装修准证的三个级别</h2>
<p>各地方政府的叫法不同，但分法相近。以沙白安南县议会（MDSB）的装修指南为例，工程分为三类：</p>
<ol>
  <li><strong>小型工程准证</strong>（<em>Permit Binaan Sementara</em>）：最简单的工程，例如油漆、板材天花板、工厂预制的铁花，以及不超过6.5平方米的地砖或墙砖。</li>
  <li><strong>装修准证</strong>（<em>Permit Pelan 24 Jam</em>）：例如更改或维修现有的篱笆和围墙、沟渠、会改变房屋外观的饰面、水管、卫浴配件、嵌入式橱柜，以及超过6.5平方米的瓷砖工程。</li>
  <li><strong>经一站式中心（OSC）批准的图则，加上CCC</strong>：例如增加超过6.5平方米的扩建、新的阁楼或夹层、拆除并重建部分房屋、建造或重建屋顶、建造围墙，或任何影响或可能影响排水和卫生的加建或更改。</li>
</ol>
<p>八打灵再也市政厅的分法类似：不改变现有结构的工程申请小型工程准证，业主可以自己申请；在现有结构上加建的工程，则要申请加建和更改图则的批准。</p>
<p>有些地方更严格。在布城，布城机构（PPj）不允许任何改变房屋外观的装修；加建的结构只可以是木制凉棚，配聚碳酸酯屋顶。</p>
<p><strong>室内装修也可能需要准证。</strong>沙白安南县议会把水管、卫浴配件和嵌入式橱柜列入装修准证；布城的指南也把室内饰面，以及水管和电线的改动算作装修。</p>

<h2>在新山装修：新山市政厅的小型装修准证</h2>
<p>在新山，小型装修要通过 OSC 3.0 Plus Online 向新山市政厅（MBJB）提出图则准证申请（<em>Permohonan Pelan Permit, Kerja Ubahsuai Kecil</em>）。它的清单要求：</p>
<ul>
  <li>装修图则，由业主和建筑师、注册建筑绘图员或顾问工程师签名，并盖上专业执业印章；</li>
  <li>正式申请信；</li>
  <li>最新的门牌税（<em>cukai harta</em>）和地税（<em>cukai tanah</em>）收据，以及地契的副本；</li>
  <li>现场的彩色照片；</li>
  <li>房屋的CCC或入伙纸（CF）副本。</li>
</ul>
<p>也就是说，在新山，即使是小型装修，也要从一份有专业人士签名的图则开始。</p>

<h2>扩建和结构改动：谁可以呈交图则</h2>
<p>需要批准图则的工程，按照第133号法令第70(2)条和《1984年统一建筑条例》（UBBL），图则必须由主要提交人或提交人呈交，也就是专业建筑师、专业工程师或注册建筑绘图员。八打灵再也市政厅也提醒业主，在任何建筑工程开始之前，先委任顾问呈交申请。</p>
<p>除了建筑图则，地方政府还可能要求：</p>
<ul>
  <li><strong>结构图。</strong>工程涉及钢筋混凝土或改变原有结构时，布城要求由注册结构工程师核证的结构图和计算书。沙白安南县议会的第三类工程，要有建筑师图则和钢筋混凝土图则。</li>
  <li><strong>邻居的同意。</strong>工程涉及与邻居相连的部分时，布城要求邻居的不反对信。沙白安南县议会的第二和第三类工程，都要有邻居的同意书。</li>
  <li><strong>规划许可（如适用）。</strong>八打灵再也市政厅说明，如果工程牵涉规划问题，就要先取得规划许可（<em>kebenaran merancang</em>）。</li>
</ul>

<h2>完工之后：CCC</h2>
<p>按照已批准图则进行的装修，由主要提交人监督工程，并在完工后发出完工及合格证书（CCC）。发证的是主要提交人，不是地方政府。详情请看我们的<a href="/blog/certificate-of-completion-and-compliance-malaysia" hreflang="en">CCC指南</a>（英文）。</p>

<h2>没有申请准证就装修，会怎样？</h2>
<p>根据第133号法令第70(11)条，没有地方政府事先的书面批准就更改建筑物，属于违法，罚款最高RM25,000；地方政府提出申请后，推事庭会下令更改或拆除该建筑物。如果没有被提控，事后才补交图则，第70(14)条规定要先缴付正常收费的五倍至二十倍，地方政府才会接受图则。</p>

<h2>我们怎样处理装修工程</h2>
<p>HIDI Lau Architect 承接有地住宅的结构装修、建筑加建和室内改造，包括独立式洋房、半独立式洋房和排屋。上图是我们在新山的项目 <a href="/project/iconic-terrace/" hreflang="en">The Iconic Terrace</a>：一间排屋，经过改造后成为有鲜明外观的现代住宅。建筑、外观和室内都由我们设计。</p>
<p>装修时，我们的<a href="/services/authority-submissions/" hreflang="en">图则呈交服务</a>（英文）和设计同步进行：</p>
<ul>
  <li>准备呈交用的图则；</li>
  <li>协调呈交时需要的其他顾问；</li>
  <li>有需要时与地方政府沟通；</li>
  <li>有需要时跟进和修改图则。</li>
</ul>
<p>设计和呈交一起规划，地方政府的要求从一开始就纳入设计考虑。</p>

<h2>表格上常见的马来文</h2>
<p>本指南引用的地方政府清单和指南多数是马来文。里面会看到这几个词：</p>
<ul>
  <li><em>Ubah suai</em>：装修、更改</li>
  <li><em>Tambahan</em>：加建</li>
  <li><em>Pelan</em>：图则</li>
  <li><em>Jiran</em>：邻居</li>
  <li><em>Arkitek</em>：建筑师</li>
  <li><em>Pelukis pelan berdaftar</em>：注册建筑绘图员</li>
</ul>

<h2>动工前先问清楚</h2>
<ul>
  <li>工程会不会增加楼面面积，或动到结构、屋顶、外观，或与邻居共用的墙？</li>
  <li>我的地方政府对这类工程要求哪一种准证或批准？</li>
  <li>谁负责准备图则和签名？谁负责呈交？</li>
  <li>完工后需不需要CCC？</li>
</ul>

<h2>资料来源</h2>
<ul>
  <li>马来西亚法律：<a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>，第1、3和70条，马来西亚总检察署。第70条也刊登于<a href="https://www.hba.org.my/laws/street/partV.htm" target="_blank" rel="noopener noreferrer">全国购屋者协会（HBA）</a>。</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>，第2和3条，房屋及地方政府部（KPKT）地方政府局。</li>
  <li>八打灵再也市政厅（MBPJ）：<a href="https://www.mbpj.gov.my/en/node/1344" target="_blank" rel="noopener noreferrer">Building Control Department FAQ</a>（马来文）。</li>
  <li>沙白安南县议会（MDSB）：<a href="https://www.mdsb.gov.my/images/panduan-ubah-suai-bangunan-mdsb/buku_ubah_suai_bangunan_mdsb_.pdf" target="_blank" rel="noopener noreferrer">Panduan Ubah Suai Bangunan</a>（马来文）。</li>
  <li>布城机构（PPj）：<a href="https://www.ppj.gov.my/storage/prosedur/164/164.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Kerja-Kerja Kecil dan Ubahsuai Bangunan Kediaman</a>（马来文）。</li>
  <li>新山市政厅（MBJB）：<a href="https://www.mbjb.gov.my/sites/default/files/2023-01/Borang%20Senarai%20Semak%20Permohonan%20Pelan%20Permit%20(Kerja%20Ubahsuaian%20Kecil)%20-MBJBOSCUTP2_14_Dec2022%20(1).pdf" target="_blank" rel="noopener noreferrer">小型装修图则准证申请清单</a>（马来文）。</li>
  <li>房屋及地方政府部（KPKT）地方政府局：<a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>（马来文）。</li>
</ul>
<p><em>本指南只提供一般资讯，不是法律意见。法令的中文名称是翻译，以官方文本为准。您的装修需要什么手续，要看房屋、工程内容和您所在地方政府的现行规定。</em></p>
`,
  },
  {
    id: "bina-rumah-atas-tanah-sendiri",
    slug: "bina-rumah-atas-tanah-sendiri",
    createdAt: "2026-12-21T14:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: indahPutraBungalow,
    lang: "ms",
    alternates: [{ lang: "en", path: "/blog/build-house-on-own-land-malaysia" }],
    title: "Bina Rumah Atas Tanah Sendiri: Kelulusan yang Diperlukan, Langkah demi Langkah",
    seoTitle: "Bina Rumah Atas Tanah Sendiri: Kelulusan yang Diperlukan",
    excerpt:
      "Untuk bina rumah atas tanah sendiri, hak milik tanah mesti membenarkan rumah, anda perlukan kebenaran merancang atau pengecualian, pelan bangunan yang diluluskan dan, apabila siap, CCC. Panduan ini menerangkan setiap kelulusan mengikut urutan dan siapa yang menguruskannya.",
    content: `
<h2>Jawapan ringkas</h2>
<p>Mahu bina rumah atas tanah sendiri? Empat perkara mesti selari sebelum rumah itu boleh dibina dan didiami:</p>
<ol>
  <li>kategori dan syarat pada hak milik tanah anda mesti membenarkan rumah;</li>
  <li>anda perlukan kebenaran merancang, kecuali jika majlis mengecualikan rumah itu;</li>
  <li>pelan bangunan mesti diluluskan oleh pihak berkuasa tempatan sebelum kerja bermula;</li>
  <li>apabila rumah siap, ia perlu Perakuan Siap dan Pematuhan (CCC) sebelum sesiapa masuk tinggal.</li>
</ol>
<p>Panduan ini untuk Semenanjung Malaysia. Sabah dan Sarawak mempunyai undang-undang tanah dan perancangan mereka sendiri. Panduan ini juga ada dalam <a href="/blog/build-house-on-own-land-malaysia">bahasa Inggeris</a>.</p>

<h2>Langkah 1: Semak apa yang dibenarkan oleh hak milik tanah anda</h2>
<p>Di bawah Kanun Tanah Negara, tanah di Semenanjung Malaysia diberi salah satu daripada tiga kategori kegunaan tanah: "pertanian", "bangunan" atau "industri". Hak milik anda juga membawa syarat, sama ada yang ditulis pada hak milik itu sendiri (syarat nyata) atau yang tersirat di bawah Kanun (syarat tersirat).</p>
<ul>
  <li><strong>Tanah bangunan:</strong> kategori biasa untuk rumah, selagi syarat nyata pada hak milik membenarkan kegunaan kediaman.</li>
  <li><strong>Tanah pertanian:</strong> Kanun membenarkan tuan tanah, atau orang yang mendiami tanah itu secara sah, membina sebuah rumah kediaman di atasnya. Rumah itu tidak boleh mengambil lebih daripada satu perlima keluasan tanah atau dua hektar, mengikut mana yang lebih kecil, dan syarat nyata pada hak milik tidak boleh menyatakan sebaliknya.</li>
  <li><strong>Selain itu:</strong> tuan tanah boleh memohon kepada Pihak Berkuasa Negeri di bawah seksyen 124 Kanun untuk mengubah kategori atau syarat tanah (ubah syarat atau tukar syarat). Di Johor, permohonan ini diuruskan oleh Pejabat Tanah dan Galian negeri.</li>
</ul>
<p><strong>Tip:</strong> baca kategori dan syarat nyata pada hak milik anda sebelum membayar untuk sebarang kerja reka bentuk. Kedua-duanya menentukan apa yang boleh dibina di atas tanah itu.</p>

<h2>Langkah 2: Kebenaran merancang</h2>
<p>Di bawah seksyen 19 Akta Perancangan Bandar dan Desa 1976 (Akta 172), tiada sesiapa, selain pihak berkuasa tempatan, boleh memulakan apa-apa pemajuan tanpa kebenaran merancang. "Pemajuan" termasuk kerja bangunan di atas tanah.</p>
<p>Ada pengecualian penting bagi sebuah rumah. Di bawah garis panduan PLANMalaysia tentang pengecualian kebenaran merancang (ExPA), yang diguna pakai oleh majlis seperti Majlis Bandaraya Johor Bahru, rumah sesebuah baharu yang tidak melebihi 3 tingkat boleh dikecualikan. Contohnya, apabila rumah itu berada di atas lot yang mempunyai suratan hak milik yang sah, di kawasan yang dizonkan untuk perumahan dalam rancangan tempatan, syarat nyata tanah itu ialah kediaman, tapak itu sudah ada jalan masuk dan urusan tanahnya telah selesai, serta tiada kerja memotong atau menambak tanah.</p>
<p>Dikecualikan atau tidak, rumah itu tetap memerlukan pelan bangunan yang diluluskan (Langkah 3). Arkitek anda akan menyemak dengan majlis laluan mana yang terpakai bagi lot anda.</p>

<h2>Langkah 3: Kelulusan pelan bangunan</h2>
<p>Di bawah seksyen 70 Akta Jalan, Parit dan Bangunan 1974 (Akta 133), tiada sesiapa boleh mendirikan bangunan tanpa kebenaran bertulis terlebih dahulu daripada pihak berkuasa tempatan. Pelan mesti dikemukakan oleh orang utama yang mengemukakan (<em>principal submitting person</em>, PSP) atau orang yang mengemukakan, iaitu orang yang berkelayakan: arkitek profesional, jurutera profesional atau pelukis pelan bangunan berdaftar. Undang-Undang Kecil Bangunan Seragam 1984 (UBBL) menetapkan cara pelan itu dikemukakan.</p>
<p>Majlis di Semenanjung Malaysia menerima permohonan ini melalui Pusat Setempat (OSC) masing-masing, yang menyelaraskan permohonan pemajuan yang diperlukan oleh sesuatu projek. Di Johor Bahru, ia ialah Unit Pusat Setempat Majlis Bandaraya Johor Bahru.</p>
<p>Tidak pasti sama ada pelukis pelan atau arkitek yang patut melukis pelan rumah anda? Panduan <a href="/blog/pelukis-pelan-vs-architect-malaysia">Pelukis Pelan or Architect?</a> (dalam bahasa Inggeris) menerangkan projek yang boleh dikemukakan oleh setiap satu. Untuk melihat isi satu set pelan dan saiz bilik minimum, baca <a href="/blog/pelan-rumah-malaysia">Pelan Rumah di Malaysia</a>.</p>

<h2>Langkah 4: Pembinaan yang diselia</h2>
<p>Pembinaan hanya bermula selepas kelulusan diperoleh. Semasa pembinaan, PSP mesti menyelia kerja supaya rumah itu mengikut pelan yang diluluskan dan syarat teknikal majlis, serta selamat dan layak untuk diduduki. Penyeliaan inilah yang membolehkan PSP memperakui rumah itu apabila ia siap.</p>

<h2>Langkah 5: CCC sebelum anda masuk rumah</h2>
<p>Perakuan Siap dan Pematuhan (CCC) dikeluarkan oleh PSP, bukan oleh majlis. Panduan CCC Kementerian Perumahan dan Kerajaan Tempatan (KPKT) menyatakan bahawa PSP yang sesuai bagi projek kediaman ialah arkitek.</p>
<p>Jangan masuk awal. Di bawah seksyen 70(27) Akta 133, menduduki bangunan, atau membenarkan orang lain mendudukinya, tanpa CCC ialah satu kesalahan. Hukumannya denda sehingga RM250,000, penjara sehingga 10 tahun, atau kedua-duanya. Baca lebih lanjut dalam <a href="/blog/certificate-of-completion-and-compliance-malaysia">panduan CCC kami</a> (dalam bahasa Inggeris).</p>

<h2>Cara kami menguruskan penyerahan pelan</h2>
<p>Di HIDI Lau Architect, penyerahan pelan kepada pihak berkuasa ialah perkhidmatan tersendiri yang berjalan seiring dengan reka bentuk. Bagi rumah di atas tanah sendiri, kerjanya meliputi:</p>
<ol>
  <li>penyediaan lukisan untuk penyerahan;</li>
  <li>penyelarasan dengan perunding lain yang berkaitan;</li>
  <li>sokongan penyerahan pelan bangunan;</li>
  <li>berurusan dengan pihak berkuasa tempatan apabila perlu;</li>
  <li>semakan pematuhan berdasarkan keperluan projek anda;</li>
  <li>dokumentasi untuk proses kelulusan;</li>
  <li>panduan tentang peraturan yang terpakai;</li>
  <li>susulan dan sokongan pindaan apabila diperlukan.</li>
</ol>
<p>Oleh sebab reka bentuk dan penyerahan dirancang bersama, rumah yang anda persetujui di atas kertas sudah direka dengan mengambil kira keperluan majlis. Kenali arkitek kami dan projek kami di halaman <a href="/arkitek-johor-bahru/">Arkitek di Johor Bahru</a>, dan lihat cara yuran arkitek dikira dalam <a href="/blog/yuran-arkitek-malaysia">Yuran Arkitek di Malaysia</a>.</p>
<p>Foto di atas ialah <a href="/project/indah-putra/">Indah Putra Bungalow</a>, sebuah rumah banglo di Johor Bahru. Kami mereka bentuk seni binanya dan reka bentuk dalamannya, serta menyelaraskan landskapnya.</p>

<h2>Soalan untuk diselesaikan sebelum bermula</h2>
<ul>
  <li>Apakah kategori dan syarat nyata pada hak milik tanah saya?</li>
  <li>Adakah rumah saya memerlukan kebenaran merancang, atau layak untuk pengecualian majlis?</li>
  <li>Siapakah PSP yang akan mengemukakan pelan dan mengeluarkan CCC?</li>
  <li>Adakah urusan tanah perlu diselesaikan dahulu, seperti permohonan tukar syarat?</li>
</ul>

<h2>Sumber</h2>
<ul>
  <li>Undang-undang Malaysia: <a href="https://e-perundangan.pkns.gov.my/img/National%20Land%20Code%20Act%20828.pdf" target="_blank" rel="noopener noreferrer">Kanun Tanah Negara (Akta 828)</a>, seksyen 52 (kategori kegunaan tanah), 115 (syarat tersirat, pertanian) dan 124 (permohonan mengubah kategori atau syarat).</li>
  <li>Undang-undang Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/1684325_BI/Act%20172%20Bersih%20As%20at%201st%20June%202021.pdf" target="_blank" rel="noopener noreferrer">Akta Perancangan Bandar dan Desa 1976 (Akta 172)</a>, seksyen 2 dan 19, Jabatan Peguam Negara.</li>
  <li>Undang-undang Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Akta Jalan, Parit dan Bangunan 1974 (Akta 133)</a>, seksyen 3 dan 70, Jabatan Peguam Negara.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Undang-Undang Kecil Bangunan Seragam 1984</a>, undang-undang kecil 2, 3 dan 25, Jabatan Kerajaan Tempatan, KPKT.</li>
  <li>PLANMalaysia: <a href="https://www.mdkt.gov.my/sites/default/files/1-panduan_pelaksanaan_expa-compressed.pdf" target="_blank" rel="noopener noreferrer">Panduan Pelaksanaan Pengecualian Kebenaran Merancang (ExPA)</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/PENGENALAN_GARIS%20PANDUAN%20PERANCANGAN%20MAJLIS%20BANDARAYA%20JOHOR%20BAHRU.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan</a> dan <a href="https://www.mbjb.gov.my/sites/default/files/2025-01/Borang%20Senarai%20Semak%20Permohonan%20Kebenaran%20Merancang%202025.pdf" target="_blank" rel="noopener noreferrer">senarai semak permohonan kebenaran merancang (2025)</a>.</li>
  <li>KPKT: <a href="https://osc3plus.kpkt.gov.my/announcement/retrieveFile/81" target="_blank" rel="noopener noreferrer">Manual OSC 3.0 Plus</a>.</li>
  <li>Jabatan Kerajaan Tempatan, KPKT: <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Soalan lazim Perakuan Siap dan Pematuhan (CCC)</a>.</li>
  <li>Pejabat Tanah dan Galian Johor: <a href="https://ptj.johor.gov.my/piagam-pelanggan-pembangunan-tanah/" target="_blank" rel="noopener noreferrer">piagam pelanggan, pembangunan tanah</a> (permohonan seksyen 124).</li>
  <li>Dewan Negeri Selangor: <a href="https://dewan.selangor.gov.my/question/penyelenggaraan-kawasan-rumah-lot/" target="_blank" rel="noopener noreferrer">jawapan bertulis tentang rumah di atas tanah lot</a>.</li>
  <li>Majlis Bandaraya Seberang Perai: <a href="https://www.mbsp.gov.my/db/kenyataan/2023/jun.pdf" target="_blank" rel="noopener noreferrer">kenyataan media, Jun 2023</a> (hukuman seksyen 70(27)(f)).</li>
</ul>
<p><em>Panduan ini ialah maklumat umum, bukan nasihat undang-undang. Apa yang diperlukan oleh tanah dan rumah anda bergantung pada hak milik anda, rancangan tempatan dan majlis anda. Syarat hak milik yang luar biasa sebaiknya disemak dengan pejabat tanah atau peguam.</em></p>
`,
  },
  {
    id: "yuran-arkitek-malaysia",
    slug: "yuran-arkitek-malaysia",
    createdAt: "2026-12-17T12:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: eastMeetsWest,
    lang: "ms",
    alternates: [{ lang: "en", path: "/blog/architect-fees-malaysia" }],
    title: "Yuran Arkitek di Malaysia: Cara Skala Fi Minimum LAM Dikira",
    seoTitle: "Kos Arkitek Malaysia: Cara Kira Yuran Ikut Skala Fi LAM",
    excerpt:
      "Yuran arkitek di Malaysia tertakluk kepada skala minimum yang ditetapkan oleh undang-undang. Bagi rumah yang direka khas atau kerja ubah suai, fi asas minimum ialah 10% daripada kos kerja sehingga RM500,000, kemudian peratusan yang semakin kecil, dan ia dibayar dalam lima peringkat.",
    content: `
<h2>Jawapan ringkas</h2>
<p>Berapa kos arkitek di Malaysia? Bagi kerja utama reka bentuk dan penyeliaan, bayaran arkitek berdaftar tidak ditentukan sesuka hati. Undang-undang menetapkan had minimumnya:</p>
<ul>
  <li><strong>Peraturannya:</strong> skala fi minimum arkitek, iaitu <em>Architects (Scale of Minimum Fees) Rules 2010</em>, yang dibuat oleh Lembaga Arkitek Malaysia (LAM) di bawah Akta Arkitek 1967. Skala ini terpakai sejak 1 Mac 2010.</li>
  <li><strong>Asas kiraan:</strong> peratusan daripada kos kerja, iaitu kos untuk membina bangunan itu. Skalanya menurun: makin besar projek, makin kecil peratusannya.</li>
  <li><strong>Rumah:</strong> rumah yang direka khas dan kerja ubah suai berada dalam kategori tertinggi. Fi asas minimumnya ialah 10% daripada kos kerja sehingga RM500,000.</li>
  <li><strong>Had bawah, bukan had atas:</strong> arkitek tidak boleh mengenakan fi lebih rendah daripada skala ini. Fi yang lebih tinggi, jika wajar kerana kepakaran khas, pengalaman atau kedudukan firma itu, hanya boleh dikenakan dengan persetujuan anda terlebih dahulu.</li>
</ul>
<p>Panduan ini menerangkan cara skala itu dikira supaya anda faham cadangan fi yang diberikan oleh arkitek. Ia tentang minimum yang ditetapkan undang-undang, bukan tentang fi kami sendiri. Panduan ini juga ada dalam <a href="/blog/architect-fees-malaysia">bahasa Inggeris</a>.</p>

<h2>Apa maksud "kos kerja"</h2>
<p>Yuran arkitek dikira sebagai peratusan daripada kos kerja (<em>cost of works</em>). Peraturan itu mentakrifkannya sebagai jumlah kos semua kerja yang direka bentuk atau diperuntukkan untuk menyiapkan bangunan mengikut standard yang dirancang. Angka yang digunakan bergantung pada peringkat projek:</p>
<ul>
  <li><strong>Sebelum tender:</strong> anggaran kos terkini yang telah anda persetujui.</li>
  <li><strong>Selepas tender:</strong> harga tender terendah yang boleh diterima, ditolak wang peruntukan luar jangka (<em>contingency sum</em>).</li>
  <li><strong>Selepas kerja siap:</strong> jumlah kontrak, atau kos akhir termasuk kerja ubahan (<em>variation</em>).</li>
</ul>
<p>Kos kerja <strong>tidak</strong> termasuk harga tanah, faedah semasa tempoh pembinaan, kos mendapatkan pembiayaan, kos pentadbiran anda sendiri, atau peralatan operasi yang bukan sebahagian tetap daripada bangunan.</p>

<h2>Projek anda dalam kategori mana</h2>
<p>Peraturan itu membahagikan bangunan kepada tiga kategori mengikut tahap kerumitannya, dan setiap kategori ada skala sendiri:</p>
<ul>
  <li><strong>Kategori 1, ciri dan kerumitan luar biasa:</strong> termasuk rumah yang direka khas dan kerja ubah suai.</li>
  <li><strong>Kategori 2, kerumitan sederhana:</strong> termasuk skim perumahan, rumah kedai, blok flat dan pangsapuri, serta bangunan pejabat.</li>
  <li><strong>Kategori 3:</strong> bangunan utiliti yang paling ringkas.</li>
</ul>
<p>Jadi, rumah keluarga yang direka khusus untuk lot anda, atau kerja ubah suai rumah anda, termasuk dalam kategori 1.</p>

<h2>Skala minimum bagi kategori 1</h2>
<ul>
  <li><strong>Sehingga RM500,000:</strong> 10% daripada kos kerja.</li>
  <li><strong>RM500,001 hingga RM1,000,000:</strong> RM50,000 campur 9.25% daripada kos yang melebihi RM500,000.</li>
  <li><strong>RM1,000,001 hingga RM2,000,000:</strong> RM96,250 campur 8.5% daripada kos yang melebihi RM1,000,000.</li>
  <li><strong>RM2,000,001 hingga RM4,000,000:</strong> RM181,250 campur 7.75% daripada kos yang melebihi RM2,000,000.</li>
</ul>
<p>Sebagai perbandingan, kategori 2 bermula pada 7.5% bagi kos sehingga RM500,000, dan kategori 3 pada 5% bagi kos sehingga RM1,000,000.</p>

<h2>Contoh kiraan</h2>
<p>Katakan anda membina rumah yang direka khas dengan kos kerja RM800,000 (kategori 1):</p>
<ul>
  <li>RM50,000 bagi RM500,000 yang pertama;</li>
  <li>campur 9.25% daripada baki RM300,000, iaitu RM27,750;</li>
  <li><strong>fi asas minimum: RM77,750</strong>, lebih kurang 9.7% daripada kos kerja.</li>
</ul>
<p>Pertubuhan Akitek Malaysia (PAM) menerbitkan jadual kiraan segera (<em>ready reckoner</em>) yang memberi angka yang sama: RM50,000 bagi RM500,000, RM77,750 bagi RM800,000, RM96,250 bagi RM1 juta dan RM181,250 bagi RM2 juta.</p>
<p>Ini contoh had minimum undang-undang, bukan sebut harga. Fi sebenar untuk projek anda dinyatakan dalam cadangan bertulis daripada arkitek anda.</p>

<h2>Apa yang termasuk dalam fi asas, dan bila ia dibayar</h2>
<p>Fi asas meliputi lima fasa kerja. Peraturan itu menetapkan bahagian fi yang perlu dibayar apabila setiap fasa siap:</p>
<ol>
  <li><strong>Reka bentuk skematik (15%):</strong> mendapatkan taklimat dan keperluan anda, lakaran reka bentuk, anggaran kos pertama dan, jika perlu, permohonan kebenaran merancang.</li>
  <li><strong>Pembangunan reka bentuk (30%):</strong> memperincikan reka bentuk supaya perunding lain boleh mula bekerja, serta lukisan kerja yang dihantar untuk kelulusan pelan bangunan.</li>
  <li><strong>Dokumentasi kontrak (25%):</strong> lukisan terperinci, dokumen tender, penilaian tender dan penyediaan kontrak pembinaan.</li>
  <li><strong>Pelaksanaan dan pengurusan kontrak (25%):</strong> memberi arahan kepada kontraktor, memeriksa kerja di tapak dan mengeluarkan perakuan siap kerja (<em>certificate of practical completion</em>).</li>
  <li><strong>Penyiapan akhir (5%):</strong> Perakuan Siap dan Pematuhan (CCC), lukisan siap bina (<em>as-built</em>), perakuan pembaikan kecacatan dan akaun muktamad.</li>
</ol>
<p>Dalam contoh RM800,000 tadi, bayaran mengikut fasa ialah RM11,662.50, RM23,325, RM19,437.50, RM19,437.50 dan RM3,887.50. Arkitek juga boleh menuntut bayaran setiap bulan atau pada selang masa yang dipersetujui, asalkan jumlahnya pada akhir setiap fasa sama dengan bahagian ini.</p>
<p>Jika arkitek dilantik hanya untuk dua fasa terakhir (mengambil alih projek yang sudah direka oleh orang lain), fi bagi kedua-dua fasa itu dinaikkan sebanyak 30%.</p>

<h2>Caj di luar fi asas</h2>
<ul>
  <li><strong>Perbelanjaan yang dituntut balik:</strong> cetakan dan salinan lukisan, kurier dan pos yang anda minta, perjalanan dan penginapan, serta iklan tender. Anda menerima satu set dokumen secara percuma pada setiap fasa.</li>
  <li><strong>Perunding lain:</strong> arkitek menasihatkan perunding lain yang diperlukan oleh projek anda dan menyelaraskan kerja mereka. Kecuali dipersetujui sebaliknya, anda sendiri yang melantik dan membayar mereka.</li>
  <li><strong>Perkhidmatan sampingan dan tambahan:</strong> kerja di luar fasa asas. Reka bentuk dalaman ialah perkhidmatan sampingan (<em>supplementary</em>) dengan minimumnya sendiri, iaitu 10% daripada kos kerjanya. Reka bentuk landskap (15%) dan pengurusan projek (3.5%) pula ialah perkhidmatan tambahan (<em>additional</em>) dengan minimum masing-masing.</li>
  <li><strong>Cukai:</strong> sebarang cukai perkhidmatan ke atas perkhidmatan arkitek dikenakan kepada anda.</li>
</ul>

<h2>Jika projek terhenti</h2>
<p>Jika projek dibatalkan atau ditangguhkan, arkitek dibayar penuh bagi fasa yang telah siap dan sebahagian bagi fasa yang sedang berjalan. Fi arkitek juga tidak dikurangkan walaupun kontraktor membayar anda penalti atau ganti rugi tertentu (LAD) kerana kelewatan.</p>

<h2>Pastikan fi dipersetujui secara bertulis</h2>
<p>Di bawah <em>Architects Rules 1996</em>, arkitek hanya boleh bersetuju untuk memberi perkhidmatan mengikut skala fi minimum, syarat pelantikan LAM dan memorandum perjanjian standardnya, melainkan Lembaga meluluskan sebaliknya. Arkitek juga mesti mendapatkan persetujuan bertulis anda terhadap fi itu dalam tempoh 60 hari selepas memaklumkannya kepada anda. Mintalah fi, skop perkhidmatan dan jadual bayaran secara bertulis sebelum kerja bermula.</p>
<p>Untuk rumah yang kecil, Pelukis Pelan Bangunan berdaftar (<em>Building Draughtsman</em>) ialah pilihan lain dengan asas fi yang berbeza. Panduan <a href="/blog/pelukis-pelan-vs-architect-malaysia">Pelukis Pelan or Architect?</a> (dalam bahasa Inggeris) menerangkan projek yang boleh dikemukakan oleh setiap satu.</p>

<h2>Cara kami bekerja dalam setiap fasa</h2>
<p>Di HIDI Lau Architect, fasa awal mengikut proses di halaman <a href="/services/architectural-design/">perkhidmatan reka bentuk seni bina</a> kami: analisis tapak dan kebolehlaksanaan reka bentuk, perancangan ruang dan susun atur, hala tuju konsep reka bentuk, pelan lantai dan pandangan sisi (<em>elevation</em>), penambahbaikan reka bentuk berdasarkan maklum balas anda, pemilihan bahan dan fasad, perancangan fungsi untuk kegunaan harian, serta penyelarasan antara reka bentuk, struktur dan keperluan pihak berkuasa. Perkhidmatan <a href="/services/authority-submissions/">penyerahan pelan kepada pihak berkuasa</a> kami kemudian menguruskan pelan itu melalui proses kelulusan majlis, dan fasa akhir ditutup dengan CCC. Kenali arkitek kami dan projek kami di halaman <a href="/arkitek-johor-bahru/">Arkitek di Johor Bahru</a>.</p>
<p>Foto di atas ialah <a href="/project/east-meets-west/">The East Meets West</a>, sebuah rumah di Johor Bahru. Kami mereka bentuk keseluruhan ruang dalamannya, termasuk kerja kayu dan perabot terbina yang dibuat khas (<em>bespoke joinery</em>).</p>

<h2>Soalan untuk ditanya sebelum melantik arkitek</h2>
<ul>
  <li>Adakah arkitek ini berdaftar dengan LAM, dan adakah firmanya amalan perunding seni bina yang berdaftar?</li>
  <li>Projek saya dalam kategori mana, dan berapakah kos kerja yang digunakan untuk mengira fi sekarang?</li>
  <li>Perkhidmatan mana yang termasuk dalam fi asas, dan mana yang sampingan atau tambahan (reka bentuk dalaman, landskap)?</li>
  <li>Perunding lain apa yang saya perlukan, dan siapa yang melantik serta membayar mereka?</li>
  <li>Bilakah setiap bayaran perlu dibuat, dan perbelanjaan apa yang dituntut balik di luar fi?</li>
</ul>
<p>Sedang merancang untuk <a href="/blog/bina-rumah-atas-tanah-sendiri">bina rumah atas tanah sendiri</a> atau <a href="/blog/renovate-rumah-malaysia">renovate rumah</a>? Kedua-dua panduan itu menerangkan kelulusan yang diperlukan langkah demi langkah. Untuk memahami lukisan yang anda terima, baca panduan <a href="/blog/pelan-rumah-malaysia">pelan rumah</a> kami.</p>

<h2>Sumber</h2>
<ul>
  <li>Lembaga Arkitek Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/LAM%20-%20Architects-Scale%20of%20Minimum%20Fees-Rule%202010.pdf" target="_blank" rel="noopener noreferrer">Architects (Scale of Minimum Fees) Rules 2010, P.U.(A) 53/2010</a>, kaedah 1, 2, 3, 4, 8 hingga 12, 23, 24, 25, 27, 29, 30 dan Jadual.</li>
  <li>Lembaga Arkitek Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/Architect%20Rules%201996%20-%20Amendment%202022.pdf" target="_blank" rel="noopener noreferrer">Architects Rules 1996, termasuk pindaan sehingga Oktober 2022</a>, kaedah 29 dan Jadual Ketiga, Bahagian Satu, perenggan 2, 4 dan 7.</li>
  <li>Pertubuhan Akitek Malaysia (PAM): <a href="https://www.pam.org.my/images/resources/practice_notes/Ready_Reckoner_fee-prac_notes.pdf" target="_blank" rel="noopener noreferrer">Ready Reckoner for Architects Fee, PAM Practice Notes 2-2020 (Oktober 2020)</a>.</li>
  <li>Lembaga Arkitek Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Akta Arkitek 1967 (Akta 117)</a>, seksyen 4(1)(d) dan 35.</li>
</ul>
<p><em>Panduan ini ialah maklumat umum tentang skala fi minimum, bukan nasihat undang-undang atau sebut harga. Fi untuk projek anda dinyatakan dalam cadangan dan perjanjian bertulis daripada arkitek anda.</em></p>
`,
  },
  {
    id: "fire-certificate-malaysia",
    slug: "fire-certificate-malaysia",
    createdAt: "2026-12-16T12:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: ritzCarlton,
    title: "Fire Certificate (Sijil Perakuan Bomba) in Malaysia: Which Buildings Need One and How Design Affects It",
    seoTitle: "Fire Certificate Malaysia: Which Buildings Need One",
    excerpt:
      "A fire certificate (Sijil Perakuan Bomba, FC) is the yearly certificate Bomba issues for designated premises. Which buildings need one, how it is applied for and renewed, what changes need notice, and where the building's design comes in.",
    content: `
<h2>The short answer</h2>
<p>A fire certificate (FC, <em>Sijil Perakuan Bomba</em>) is issued by the Fire and Rescue Department of Malaysia (Bomba) under the Fire Services Act 1988 (Act 341). In short:</p>
<ul>
  <li>only <strong>designated premises</strong> need one: buildings whose use and size are listed in a government order, such as larger hotels, hospitals, offices, shops and factories;</li>
  <li>a house lived in as a single private home does not need one, and nor does a place used mainly for public worship;</li>
  <li>the certificate is <strong>renewed every year</strong>, and the owner commits an offence if designated premises have no certificate in force;</li>
  <li>most of what Bomba checks, such as escape routes, fire walls, sprinklers and alarms, is decided when the building is designed, long before anyone applies.</li>
</ul>
<p>This guide covers Peninsular Malaysia and the federal fire law.</p>

<h2>A fire certificate is not the CCC's fire safety certificate</h2>
<p>Two different Bomba documents are easy to mix up:</p>
<ul>
  <li><strong>The fire safety certificate for the CCC.</strong> When a new building is finished, the Certificate of Completion and Compliance (CCC) needs a certificate of fire safety from Bomba, attached to Forms G8 and G9. Residential buildings up to 18 metres high do not need it. This happens once, at completion. Read more in our <a href="/blog/certificate-of-completion-and-compliance-malaysia">guide to the CCC</a>.</li>
  <li><strong>The fire certificate (FC).</strong> This is for designated premises while they are in use, and it is renewed every year for as long as the premises stay designated.</li>
</ul>
<p>So a new hotel, for example, deals with Bomba during design and construction, at completion, and then every year once it is open.</p>

<h2>Which buildings need a fire certificate</h2>
<p>Section 27 of Act 341 lets the Director General of Fire and Rescue decide, by an order published in the Gazette, which uses, sizes or locations of premises are designated. That order is the Fire Services (Designated Premises) Order 1998, amended in 2020. It lists premises by use, with a size for each: designated premises include, for example, hospitals, hotels, factories, office buildings and shops that meet its criteria. A small shop or office is usually below the sizes in the order; a large one may not be.</p>
<p>Three more points from the Act:</p>
<ul>
  <li>if one part of a building is designated, the rest of the building is treated as part of the designated premises (section 27(2));</li>
  <li>premises used solely or mainly for public religious worship, and a house occupied as a single private dwelling, do not need a fire certificate (section 28(3));</li>
  <li>even for those, the Director General can order periodic inspections and give directions if there is a fire hazard (section 28(3)).</li>
</ul>
<p>Because the sizes depend on the use, the floor area and the number of storeys or rooms, check the current order, or ask Bomba, before you assume your building is in or out.</p>

<h2>How the certificate is applied for and renewed</h2>
<p>Under section 29 of the Act:</p>
<ol>
  <li>the owner, the occupier or the person managing the premises applies to the Director General in the prescribed form;</li>
  <li>Bomba may ask for plans of the premises and other details within a set time, and the application is treated as withdrawn if they are not sent;</li>
  <li>Bomba inspects the premises, and issues the certificate, with conditions if it sees fit, when it is satisfied the fire-fighting equipment and fire safety installations are adequate for the building's use;</li>
  <li>if they are not adequate, Bomba serves a notice saying what must be done, and by when, before the certificate can be issued.</li>
</ol>
<p>The certificate must be renewed every year (section 28(2)). Since 2018 the Act has also required the owner, occupier or manager of designated premises to set up a fire safety organisation for the building (section 27A). In October 2026 Bomba said that from 1 April 2027, designated premises will have to appoint a fire safety manager and fire safety officers. Owners will get six to 18 months to prepare, depending on when their certificate expires. If Bomba refuses a certificate or imposes conditions you disagree with, you can appeal in writing to the Minister within 21 days (section 34).</p>

<h2>Changing a building that holds a certificate</h2>
<p>A renovation can make fire safety facilities inadequate, for example by blocking an escape route or moving partitions away from the sprinklers. That is why section 32(2) requires the occupier to give Bomba notice <em>before</em> starting a material change to premises that hold a fire certificate. Starting without notice is an offence.</p>
<p>If Bomba finds the change would make the facilities inadequate, it tells the occupier what steps to take, and once they are taken it amends the certificate or issues a new one (section 32(3)). For what else a commercial renovation needs, read our <a href="/blog/shop-lot-renovation-malaysia">guide to shop lot renovation</a>.</p>

<h2>Where the design comes in</h2>
<p>Most of what decides a fire certificate is fixed long before the application. Part VII (fire safety installation requirements) and Part VIII (fire alarm and extinguishment systems) of the Uniform Building By-Laws 1984 set the fire rules for a building's design, and Bomba is one of the technical agencies in the council approval process:</p>
<ul>
  <li><strong>Building plans.</strong> The building plans, drawn by the architect, carry the passive fire design: compartments, fire-rated walls and doors, escape routes and staircases.</li>
  <li><strong>Fire services plans.</strong> Under by-law 245(2), the plans, drawings and calculations of all fire-fighting installations must be submitted to Bomba and approved before work starts. The council's One Stop Centre manual (OSC 3.0 Plus) has the submitting person send Bomba a detailed fire services plan, covering passive and active fire protection and mechanical ventilation, after the main approvals and before the stage inspections during construction.</li>
  <li><strong>Completion.</strong> The certificate of fire safety for the CCC (Forms G8 and G9), as above.</li>
</ul>
<p>A building whose fire safety was planned into the layout from the first sketch reaches each of these steps with fewer changes, and is better prepared for its yearly renewal once it is in use.</p>

<h2>What happens without one</h2>
<p>Under section 33 of the Act, as amended in 2018, if designated premises have no fire certificate in force, the owner commits an offence, with a fine of up to RM50,000, up to five years' jail, or both.</p>
<p>Bomba is enforcing this. In June 2025 its deputy director-general (operations) said that of 9,321 designated premises nationwide, only 5,801 (62.2%) held a valid fire certificate, and that its efforts to improve enforcement include the ePremis platform and digital inspections and monitoring.</p>

<h2>How we handle the submissions</h2>
<p>At HIDI Lau Architect, authority submissions are a service of their own, run alongside the design, so the rules that apply, fire safety among them, are part of the drawings from the start. The service covers:</p>
<ol>
  <li>preparing the submission drawings;</li>
  <li>coordinating the other consultants the project needs;</li>
  <li>building plan submission support;</li>
  <li>liaising with the local authority where required;</li>
  <li>a compliance review based on your project's requirements;</li>
  <li>the documents for the approval process;</li>
  <li>guidance on the rules that apply;</li>
  <li>follow-up and revisions when they are needed.</li>
</ol>
<p>Our own work includes hospitality projects: for The Ritz-Carlton Langkawi, our team's work over six years covered architecture, interior design and material specification. Hotels are one of the uses the designated premises order lists.</p>

<h2>Questions to settle early</h2>
<ul>
  <li>Will the building, or any part of it, be designated premises under the current order?</li>
  <li>If it already holds a fire certificate, has Bomba been given notice of the changes you plan?</li>
  <li>Who will prepare the fire services plans, and when will they go to Bomba?</li>
  <li>Who in your organisation will be responsible for the yearly renewal and the fire safety organisation?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://fkt.utm.my/jkkp/wp-content/uploads/sites/198/2023/04/Act-341-Fire-Services-Act-1988.pdf" target="_blank" rel="noopener noreferrer">Fire Services Act 1988 (Act 341)</a>, online updated text as at 1 October 2018, sections 27, 27A, 28, 29, 32, 33 and 34 (copy hosted by Universiti Teknologi Malaysia), and the <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20341.pdf" target="_blank" rel="noopener noreferrer">2009 reprint</a>, Attorney General's Chambers.</li>
  <li>Bomba: <a href="https://www.bomba.gov.my/images/05-penerbitan/akta-perkhidmatan/Act-A1764-Fire-Services-Amendment-Act-2025.pdf" target="_blank" rel="noopener noreferrer">Fire Services (Amendment) Act 2025 (Act A1764)</a>, which does not change the sections above.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>, by-laws 25 and 245 and Parts VII and VIII, Local Government Department, KPKT.</li>
  <li>KPKT: <a href="https://osc3plus.kpkt.gov.my/announcement/retrieveFile/81" target="_blank" rel="noopener noreferrer">Manual OSC 3.0 Plus</a> (Bomba's detailed fire services plan).</li>
  <li>Skrine, advocates and solicitors: <a href="https://www.skrine.com/insights/alerts/november-2020/fire-safety-requirements-enhanced" target="_blank" rel="noopener noreferrer">Fire Safety Requirements Enhanced</a> (6 November 2020).</li>
  <li>IPM, fire engineering consultants: <a href="https://ipm.my/wp-content/uploads/2024/05/Does-Your-Building-Require-a-Fire-Certifcate-FC.pdf" target="_blank" rel="noopener noreferrer">Does Your Building Require a Fire Certificate (FC)?</a> (27 May 2024).</li>
  <li>The Star: <a href="https://www.thestar.com.my/news/nation/2025/06/04/only-622-of-designated-premises-have-valid-fire-certs-says-bomba" target="_blank" rel="noopener noreferrer">Only 62.2% of designated premises have valid Fire Certs, says Bomba</a> (4 June 2025), and Kosmo: <a href="https://www.kosmo.com.my/2025/06/04/3520-premis-belum-miliki-sijil-perakuan-bomba/" target="_blank" rel="noopener noreferrer">3,520 premis belum miliki Sijil Perakuan Bomba</a> (4 June 2025).</li>
  <li>Bernama, via Newswav: <a href="https://newswav.com/article/nearly-9-500-buildings-across-malaysia-must-appoint-fire-safety-managers-fr-A2610_R8p4dD" target="_blank" rel="noopener noreferrer">Nearly 9,500 buildings across Malaysia must appoint fire safety managers from April 2027, Bomba D-G says</a> (6 October 2026).</li>
</ul>
<p><em>This guide is general information, not legal advice. Whether your building is designated, and what Bomba requires of it, depends on the current order, your building and Bomba's own assessment.</em></p>
`,
  },
  {
    id: "double-storey-terrace-house-malaysia",
    slug: "double-storey-terrace-house-malaysia",
    createdAt: "2026-12-09T09:39:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: suteraLiving,
    alternates: [{ lang: "ms", path: "/blog/rumah-teres-2-tingkat-malaysia" }],
    title: "Double-Storey Terrace House in Malaysia: Rules and Design Ideas for a Narrow Lot",
    seoTitle: "Double Storey Terrace House Malaysia: Design Rules and Ideas",
    excerpt:
      "A double-storey terrace house (rumah teres 2 tingkat) sits on a narrow lot with neighbours on both sides. The rules that shape the lot, the by-laws for daylight, air wells and party walls, and the design moves that bring light and air into the middle of the house.",
    content: `
<h2>The short answer</h2>
<p>A double-storey terrace house (<em>rumah teres 2 tingkat</em>) sits on a narrow, deep lot and shares its side walls with the houses next door. Most of its design problems come from that shape, and most good terrace designs solve them the same way: by bringing daylight and fresh air into the middle of the house. This guide is also available <a href="/blog/rumah-teres-2-tingkat-malaysia" hreflang="ms">in Bahasa Malaysia</a>.</p>
<ul>
  <li><strong>The lot:</strong> the national housing planning guideline sets a minimum lot of 5.5 by 19.8 metres (18 by 65 feet) for a medium-cost terrace house of two to three storeys, and Majlis Bandaraya Johor Bahru (MBJB) uses the same 18 by 65 feet for an intermediate unit.</li>
  <li><strong>The front:</strong> both guidelines ask for a front setback of at least 6.1 metres (20 feet).</li>
  <li><strong>Light and air:</strong> the Uniform Building By-Laws 1984 ask every room for windows of at least 10% of its floor area, with at least half of that able to let air through.</li>
  <li><strong>Shared walls:</strong> an opening in a party wall needs the written consent of the owners of the properties concerned.</li>
</ul>
<p>This guide covers landed terrace houses in Peninsular Malaysia, with Johor Bahru as the example. For the permits to renovate or extend, see our guides to <a href="/blog/house-renovation-malaysia">house renovation permits</a> and <a href="/blog/house-extension-malaysia">house extensions</a>.</p>

<h2>What makes a terrace house</h2>
<p>The Uniform Building By-Laws define a terrace house as a residential building designed as a single dwelling unit and forming part of a row of at least three such buildings. A wall that separates two buildings belonging to different owners is a <em>party wall</em>.</p>
<p>That shape sets the design brief. An intermediate unit has a neighbour on each side, so daylight and breeze can reach it only through the front, the back and the roof. A corner unit also has one open side, which can take windows along its length. If your house shares only one wall, it is a <a href="/blog/semi-d-house-malaysia">semi-D</a>, with its own lot rules.</p>

<h2>The lot: what the planning guidelines set</h2>
<p>The national Housing Planning Guideline (<em>Garis Panduan Perancangan Perumahan</em>) and MBJB's own housing guideline set these standards for terrace housing:</p>
<ul>
  <li><strong>Lot size:</strong> at least 5.5 by 19.8 metres (18 by 65 feet) for a medium-cost terrace house of two to three storeys (national guideline). MBJB sets 18 by 65 feet for an intermediate unit of two or three storeys, and 38 by 65 feet for a unit beside a road reserve.</li>
  <li><strong>Front setback:</strong> at least 6.1 metres (20 feet) in both, and 6.1 metres (20 feet) on the side of a corner unit that faces a road.</li>
  <li><strong>Car porch:</strong> the national guideline keeps the front end of the car porch at least 3.05 metres (10 feet) from the front boundary.</li>
  <li><strong>Height:</strong> both allow terrace houses of up to three storeys.</li>
</ul>
<p><strong>A worked example:</strong> take the 20-foot front setback off an 18 by 65 foot lot and at most 45 feet of depth is left for the house, two and a half times its width, before the rear-lane rules and your council's other conditions. Every room on each floor has to share that long, narrow strip.</p>

<h2>The four problems of a narrow terrace house</h2>
<ul>
  <li><strong>A dark middle.</strong> Rooms in the middle of the plan, often the staircase and the dining area, sit far from the front and back windows.</li>
  <li><strong>Still air.</strong> With no side windows, air has to cross the full depth of the house to move.</li>
  <li><strong>Heat.</strong> The roof and the front and back walls take the sun, and the upper floor sits right under the roof.</li>
  <li><strong>A crowded front.</strong> The car porch, the gate, shoes and bins all compete for the setback area.</li>
</ul>

<h2>Design moves that work</h2>
<h3>Bring light in from above</h3>
<p>A skylight over the staircase, or an open air well in the middle of the plan, gives the centre of the house its own daylight. Where an air well is provided, the by-laws set its size: for a building of up to two storeys, at least 7 square metres and at least 2.5 metres wide in any direction. An air well that serves only bathrooms and toilets may be smaller: 3.5 square metres and 2 metres wide.</p>
<h3>Let air cross the house</h3>
<p>Line up openings at the front and the back, keep the ground floor open where you can, and put high windows or vents at the top of the stair so warm air can leave. Every room still needs windows of at least 10% of its floor area, with openings for the free passage of air of at least half of that (5% of the floor area). Every bathroom or toilet needs openings of at least 0.2 square metres.</p>
<h3>Keep open spaces open</h3>
<p>Many owners later roof over the back yard or an air well for extra space. Where that open space was provided to meet the by-laws, by-law 31 says no one may alter it or roof over it without the council's written approval, and the council can order the roof removed.</p>
<h3>Use the facade as shade</h3>
<p>The front facade is the face the street sees, and the one where design can do the most. Overhangs, screens and recessed windows can shade the rooms behind it and keep them private from the road.</p>
<h3>Respect the party walls</h3>
<p>Making or leaving an opening in a party wall, for example to join two units, needs the written consent of the owners of the properties concerned and must follow the by-laws; the by-laws as first gazetted also ask for the council's consent. When the opening is no longer used, it must be closed up and bonded back into the wall. For works near your neighbours, see our <a href="/blog/house-extension-malaysia">house extension guide</a>.</p>

<h2>Examples from our terrace projects</h2>
<ul>
  <li><a href="/project/iconic-terrace/">The Iconic Terrace</a>, Johor Bahru: the challenge was to lift a standardised terrace house into a distinctive home without compromising livability or construction efficiency. The answer came through facade detailing, generous interior volumes and a refined material palette.</li>
  <li><a href="/project/sutera-terrace/">Sutera Terrace Corner</a>, Johor Bahru (its living room is pictured above): a corner unit designed to make the most of its plot, with expansive glazing and open-plan living areas that had to stay practical and comfortable in Malaysia's tropical climate.</li>
</ul>

<h2>How we design a terrace house</h2>
<p>At HIDI Lau Architect, we study the site, the surrounding environment, the way you live, the flow between spaces, natural light, ventilation, materials and long-term use before we shape the design. On a terrace lot, that study decides where the light and the breeze come in, and how the rooms line up between the front and the back. See our <a href="/services/architectural-design/">architectural design service</a>, and our <a href="/services/interior-design/">interior design service</a> if you are keeping the shell and reworking the inside.</p>
<p>For who may submit your plans to the council, read <a href="/blog/pelukis-pelan-vs-architect-malaysia">Pelukis Pelan or Architect?</a></p>

<h2>Questions to settle before you renovate or rebuild</h2>
<ul>
  <li>Is your house an intermediate unit or a corner unit, and which way does the front face?</li>
  <li>Which rooms are dark or hot today, and at what time of day?</li>
  <li>Has the back yard or an air well already been roofed over, and was it approved?</li>
  <li>Do you plan any work on or near a party wall?</li>
  <li>Will you add a floor, extend at the back, or keep the shell and rework the inside?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Jabatan Perancangan Bandar dan Desa Semenanjung Malaysia (now PLANMalaysia): <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2021-12/GP_Perumahan.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan Perumahan (2014)</a>, sections 8.2.1 (lot size, table 8.1), 8.2.4 (setbacks, table 8.4) and 8.2.5 (height, table 8.8).</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/GARIS%20PANDUAN%20PERUMAHAN_GP%20PERANCANGAN%20MBJB.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan: Perumahan</a>, PR 05 Rumah Teres.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984, incorporating amendments up to 2021</a>, by-laws 2, 31, 39, 40 and 86, Local Government Department, KPKT.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2019-06/1a.%20Uniform%20Building%20By-Laws%201984-K.GN_.5178_1984.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984 as gazetted (G.N. 5178/1984)</a>, by-laws 2, 31, 39, 40 and 87, Local Government Department, KPKT.</li>
</ul>
<p><em>This guide is general information, not legal advice. What your lot allows depends on your land title, the local plan and your council's current guideline.</em></p>
`,
  },
  {
    id: "shop-lot-renovation-malaysia",
    slug: "shop-lot-renovation-malaysia",
    createdAt: "2026-12-01T07:45:00Z",
    author: "HIDI Lau Architect",
    tags: "Interior Design",
    image: rabbitHoleSeating,
    title: "Shop Lot Renovation in Malaysia: Permits, Fire Safety and Your Landlord",
    seoTitle: "Shop Lot Renovation Malaysia: Permits and Fire Safety",
    excerpt:
      "Renovating a shop lot or office in Malaysia (ubahsuai kedai)? Which works need a council permit or full plans, fire safety, landlord consent and change of use.",
    content: `
<h2>The short answer</h2>
<p>Renovating a shop lot, shophouse or office unit in Malaysia (<em>ubahsuai kedai</em>) needs your local council's approval before work starts. How much paperwork depends on the work:</p>
<ul>
  <li><strong>Small, non-structural works</strong> such as finishes, ceilings, wiring or a few partition walls: many councils issue a minor works permit on a simple sketch plan, and some let the owner apply without a consultant.</li>
  <li><strong>Bigger or structural works</strong>, or more rooms than the minor permit allows: full building plans, submitted through a registered architect or building draughtsman.</li>
  <li><strong>Fire safety</strong>: if your premises are designated under the Fire Services Act, they need a fire certificate, and if you hold one you must notify the fire and rescue department (Bomba) before making a material change.</li>
  <li><strong>If you rent the unit</strong>: councils commonly ask for the landlord's papers or signature.</li>
</ul>
<p>This guide covers commercial renovations and fit-outs in Peninsular Malaysia. For a house, read our <a href="/blog/house-renovation-malaysia">guide to renovation permits for homes</a>.</p>

<h2>Why a shop renovation needs the council's approval</h2>
<p>Under section 70(1) of the Street, Drainage and Building Act 1974 (Act 133), no one may erect a building without the local authority's prior written permission, and section 70(16) treats adding to or altering a building with new foundations, or a new, partly new or bigger structure, as erecting a building. For smaller jobs, by-law 18 of the Uniform Building By-Laws 1984 lets councils accept sketch plans for minor erections, minor alterations and additions and issue a permit instead of approved plans, but the council can still ask for normal building plans if it thinks the work needs them.</p>
<p>The building by-laws also expect alterations to be drawn clearly. By-law 14 says that in plans for additions or alterations, including a subdivision of rooms, the parts to be removed are shown in dotted lines and new work in red or black.</p>

<h2>Minor works permit or full building plans?</h2>
<p>Councils draw the line in their own way. Two examples:</p>
<ul>
  <li><strong>Seremban City Council (MBS)</strong> runs a miscellaneous minor works permit that the owner can apply for without a consultant. It covers works such as plumbing and sanitary fittings, wiring, ceilings, tiling, built-in furniture and doors, plus a separate partition wall permit for business premises of up to five spaces or rooms. Above five, the applicant must submit a building plan application through a registered architect or building draughtsman.</li>
  <li><strong>Kuala Lumpur City Hall (DBKL)</strong> said in 2022 that owners, tenants and business operators doing minor renovation work, such as small partitions or additions that do not affect the building's original structure, on shophouses, offices and retail lots no longer need to appoint a principal submitting person such as an architect, and can apply to DBKL directly.</li>
</ul>
<p>The rules are being brought together: in March 2026 the National Council for Local Government approved guidelines to standardise renovation applications for homes and commercial premises nationwide. They take effect through each state and council, so check what your council applies today.</p>
<p>Whatever the route, the owner carries the risk. Seremban's permit page says the owner is fully responsible for the structures built, including their materials, position, stability and strength.</p>

<h2>If you rent the unit: your landlord</h2>
<p>Most shops and offices are rented, and councils check who owns the unit. Seremban asks for the land ownership or official search document and the sale and purchase agreement or tenancy agreement with a minor works application. Majlis Bandaraya Johor Bahru's shop awning permit guide asks a tenant applicant to get the building owner's signed consent. Settle with your landlord what you may change before you design, and read your tenancy agreement for anything it says about alterations and reinstatement.</p>

<h2>Changing what the space is used for</h2>
<p>The building by-laws group every building, or every compartment of one, by its use. The groups include office (purpose group IV), shop (group V) and place of assembly (group VII), and where one building holds compartments with different uses, each is classed separately. The shop group expressly includes selling food or drink to the public for immediate consumption, as well as barbers and hairdressers. Turning an office into a café, for example, moves the space into a different group, and the fire requirements in the by-laws are set by these groups.</p>
<p>A change of use can also raise planning and licensing questions, so tell your architect what the space will be used for at the start, not after the design is done.</p>

<h2>Fire safety and Bomba</h2>
<p>Under the Fire Services Act 1988 (Act 341), the Director General of Fire and Rescue can designate premises by their use, size or location. Every designated premises needs a fire certificate, renewed every year (places of worship and single private dwellings are excluded). Bomba has said it enforces this under the Act, and that in June 2025 only 62.2% of designated premises nationwide held a valid fire certificate.</p>
<p>If your premises hold a fire certificate, section 32(2) of the Act says the occupier must notify the Director General before starting any material change to the premises; starting without that notice is an offence. Ask early whether your building is designated, and bring the fire requirements into the design rather than fitting them in at the end.</p>

<h2>Awnings and the shop front</h2>
<p>Work outside the unit has its own permits. Johor Bahru's shop awning permit, for example, is considered only for individual titles (not strata titles), allows an awning up to 2 metres out, with a steel structure at least 2,100 mm above the road or car park level, and keeps the five-foot way clear: it may not be used for trading, cooking or planters. Seremban's commercial awning permit allows a projection of up to 1.83 metres, without poles.</p>

<h2>How we plan a commercial fit-out</h2>
<p>Our commercial interiors are designed to support brand identity, customer experience, workflow and long-term function. Our <a href="/services/interior-design/">interior design</a> work covers the concept, space planning and furniture layout, materials, lighting and finishes, and coordination between the interior and the building's structure. Our <a href="/services/authority-submissions/">authority submissions</a> work runs alongside: submission drawings, coordinating the other consultants, liaising with the council where required, a compliance review based on the project's requirements, and follow-up and revisions when they are needed.</p>
<p>The seating pictured above is from <a href="/project/rabbit-hole-kl/">The Rabbit Hole KL</a>, a café by day and bar by night on Changkat Bukit Bintang, Kuala Lumpur, designed by our studio from concept through design development: one interior that had to work for two uses. Our hospitality work also includes <a href="/project/langkawi-kitchen/">Langkawi Kitchen</a> for The Ritz-Carlton Langkawi.</p>

<h2>Questions to settle before you renovate</h2>
<ul>
  <li>Is the work only finishes and fittings, or does it add rooms, partitions or structure?</li>
  <li>How many rooms will the partitions create, and does my council's minor permit cover that?</li>
  <li>Do I own the unit, or do I need my landlord's papers and signature?</li>
  <li>Will the use change, for example from office to café or shop?</li>
  <li>Are the premises designated for a fire certificate, and has Bomba been told about the change?</li>
  <li>Does the shop front, awning or signage need its own permit?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, section 70, Attorney General's Chambers. Section 70 is also published by the <a href="https://www.hba.org.my/laws/street/partV.htm" target="_blank" rel="noopener noreferrer">National House Buyers Association (HBA)</a>.</li>
  <li>Local Government Department, KPKT: <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2019-06/1a.%20Uniform%20Building%20By-Laws%201984-K.GN_.5178_1984.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>, by-laws 14, 18 and 134 and the Fifth Schedule.</li>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20341.pdf" target="_blank" rel="noopener noreferrer">Fire Services Act 1988 (Act 341)</a>, sections 27, 28 and 32, Attorney General's Chambers.</li>
  <li>Majlis Bandaraya Seremban: <a href="https://www.mbs.gov.my/en/business/license-permit-application/miscellaneous-minor-works-permit" target="_blank" rel="noopener noreferrer">Miscellaneous Minor Works Permit</a>, and its <a href="https://www.mbs.gov.my/sites/default/files/2021-04/Permohonan%20Permit%20Kerja%20Kecil%20Pelbagai%20%28kemaskini%2026%20Mac%202021%29%20%2800000003%29.pdf" target="_blank" rel="noopener noreferrer">application form</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://aplikasi.mbjb.gov.my/awning/user/assets/pdf/garis_panduan_permohonan_permit_kedai.pdf" target="_blank" rel="noopener noreferrer">Permit Awning Kedai &amp; Railing</a>.</li>
  <li>Bernama: <a href="https://www.bernama.com/en/general/news.php?id=2119143" target="_blank" rel="noopener noreferrer">Minor renovations on premises do not require certified permit</a> (9 September 2022).</li>
  <li>The Star: <a href="https://www.thestar.com.my/news/nation/2026/03/12/govt-to-standardise-renovation-application-procedures-nationwide" target="_blank" rel="noopener noreferrer">Govt to standardise renovation application procedures nationwide</a> (12 March 2026) and <a href="https://www.thestar.com.my/news/nation/2025/06/04/only-622-of-designated-premises-have-valid-fire-certs-says-bomba" target="_blank" rel="noopener noreferrer">Only 62.2% of designated premises have valid Fire Certs, says Bomba</a> (4 June 2025).</li>
</ul>
<p><em>This guide is general information, not legal advice. What your renovation needs depends on your building, your tenancy and your council's current rules.</em></p>
`,
  },
  {
    id: "house-extension-malaysia",
    slug: "house-extension-malaysia",
    createdAt: "2026-11-24T04:40:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: iconicTerraceBedroom,
    title: "House Extension in Malaysia: Approvals, Setbacks and Your Neighbours",
    seoTitle: "House Extension Malaysia: Setback Rules, Approval and CCC",
    excerpt:
      "Extending a terrace or semi-D house in Malaysia needs the council's approval first. What counts as an extension, setbacks, your neighbour's consent and the CCC.",
    content: `
<h2>The short answer</h2>
<p>A house extension in Malaysia (<em>extension rumah</em>, or <em>ubah tambah</em> and <em>sambungan</em> in council forms) needs your local council's approval before work starts. In law, adding floor space or a new roof to an existing house counts as erecting a building, so the council must give written permission first. For a terrace, semi-detached or cluster house, expect the council to ask for:</p>
<ul>
  <li>drawings that show what is new and what is demolished, prepared by an architect, engineer or registered draughtsman;</li>
  <li>the setbacks your extension keeps from the road and the lot boundary;</li>
  <li>your neighbour's consent where the work touches a shared wall or structure;</li>
  <li>a registered engineer's drawings and calculations for new concrete floors or structural changes.</li>
</ul>
<p>This guide covers extensions to landed houses in Peninsular Malaysia, with Johor Bahru as the example. If your work is smaller, such as new finishes, doors or tiles, read our <a href="/blog/house-renovation-malaysia">guide to renovation permits</a> instead.</p>

<h2>Why an extension needs approval</h2>
<p>Under section 70(1) of the Street, Drainage and Building Act 1974 (Act 133), no one may erect a building without the local authority's prior written permission. Section 70(16) treats anyone who adds to or alters an existing building in a way that involves new foundations, or a new, partly new or bigger structure or roof on existing walls or foundations, as erecting a building. That is what most extensions do.</p>
<p>Councils draw the same line. Majlis Daerah Sabak Bernam's renovation guide, for example, puts an extension adding more than 6.5 square metres, a new loft or mezzanine floor, and building or rebuilding a roof in its highest category: approved plans through the council's One Stop Centre (OSC), and a Certificate of Completion and Compliance (CCC) at the end.</p>

<h2>The common extensions, and what each one needs</h2>
<ul>
  <li><strong>A rear or kitchen extension on the ground floor.</strong> The most common one. Johor councils publish ready-made sketch plans for simple ground-floor extensions: Majlis Bandaraya Pasir Gudang's cover front, rear and side extensions on the ground floor only, for terrace, cluster, semi-detached and detached houses. Anything the sketch plans do not show, including a reinforced concrete roof, must be submitted separately by a qualified person such as an architect, civil engineer or registered draughtsman.</li>
  <li><strong>A side extension on a corner or semi-detached lot.</strong> Here the setbacks to the side road reserve or the lot boundary decide how far you can build (see the next section).</li>
  <li><strong>An upper-floor extension or balcony.</strong> Pasir Gudang asks for design drawings and calculations for an upper-floor extension, including balconies. Johor Bahru asks for reinforced concrete plans and calculations certified by a registered engineer for a new reinforced concrete floor slab (its guide sets a 1.5-metre threshold), or for breaking into a reinforced concrete wall.</li>
  <li><strong>An extra storey on a terrace house.</strong> This can raise planning questions as well as building ones. Subang Jaya's council guideline allows extra storeys on terrace houses but asks for the planning permission and building plan applications to be submitted together, and Majlis Bandaraya Petaling Jaya notes that where work raises planning issues, planning permission (<em>kebenaran merancang</em>) must be approved first.</li>
</ul>
<p>Some councils also limit what an extended space may become. Perbadanan Putrajaya, for example, does not allow a roofed dry yard to be enclosed and turned into a wet kitchen.</p>

<h2>Setbacks: how far you can build</h2>
<p>A setback (<em>anjakan bangunan</em>) is the distance a building must keep from the road reserve or the lot boundary. Each council sets its own numbers, and they can differ by house type and street, so ask your council or your architect before you design.</p>
<p>Majlis Bandaraya Johor Bahru's guide to minor additions (<em>Kerja-kerja Kecil Rumah Kediaman</em>) asks every drawing to show the building setback and the roof overhang. Its sketch plans show:</p>
<ul>
  <li>6.0 metres from the front road reserve for walls;</li>
  <li>2.5 metres for a porch or terrace;</li>
  <li>2.5 metres from the side road reserve on a corner lot;</li>
  <li>on some house types, 2.0 metres from the lot boundary for the roof overhang.</li>
</ul>
<p>Other councils use other numbers. Subang Jaya's guideline, for example, allows a front balcony up to a line 10 feet from the front lot boundary, and an upper-floor rear extension up to the rear lot boundary.</p>

<h2>Your neighbour and the party wall</h2>
<p>On a terrace, semi-detached or cluster house you share a wall, and often a structure, with your neighbour. Johor Bahru asks for your neighbour's acknowledgement, with a copy of their assessment receipt, when the work involves a shared structure, and its guide says that walls, fences and dividing walls must not take in or involve the neighbour's lot without their written permission. Putrajaya and Sabak Bernam also ask for a neighbour's letter for work next to their house.</p>
<p>Talk to your neighbour early. Their consent is part of the application, and the shared wall often decides how the new structure is built.</p>

<h2>What the drawings show</h2>
<p>Johor Bahru's guide lists what an extension drawing must show:</p>
<ul>
  <li>a site plan with three surrounding road names, the lot and building numbers of your lot and the next lot, and the north point;</li>
  <li>floor plans and sections with the setbacks, the proposed roof overhang, each room's name and use, and the floor area of each added space;</li>
  <li>a table of existing and added floor area;</li>
  <li>new work coloured red, and anything to be demolished in yellow dashed lines.</li>
</ul>
<p>Both Johor Bahru and Pasir Gudang say that the owner is fully responsible for the stability and strength of what is built, and that an approval or permit lasts one year: if it runs out before you build, you apply again under the same council reference. Johor Bahru also reminds owners that other bodies, such as the fire and rescue department, the water company, TNB or Indah Water, may need to give written permission where the work affects them.</p>

<h2>When the work is finished: the CCC</h2>
<p>For an extension built under approved plans, the principal submitting person (an architect, a professional engineer or a registered building draughtsman) supervises the work and issues the CCC at the end. The CCC is issued by the principal submitting person, not by the council. Read more in our <a href="/blog/certificate-of-completion-and-compliance-malaysia">guide to the CCC in Malaysia</a>.</p>

<h2>If you extend without approval</h2>
<p>Under section 70(11) of Act 133, altering a building without the local authority's prior written permission is an offence with a fine of up to RM25,000, and on the council's application a Magistrate's Court will order the building to be altered or demolished. Where plans are submitted after work has started, section 70(14) allows a payment of five to twenty times the normal fees, as Pasir Gudang's guide also reminds owners.</p>

<h2>How we plan an extension</h2>
<p>HIDI Lau Architect takes on structural renovations and architectural additions for landed homes, including bungalows, semi-detached homes and link houses. On an extension, our <a href="/services/architectural-design/">architectural design</a> work starts with site analysis and design feasibility, then space planning, floor plans and elevations, and coordination between the design, the structure and the authority requirements. Our <a href="/services/authority-submissions/">authority submissions</a> work runs alongside: preparing the submission drawings, coordinating the other consultants the submission needs, liaising with the council where required, and follow-up and revisions when they are needed.</p>
<p>The bedroom pictured above is from <a href="/project/iconic-terrace/">The Iconic Terrace</a>, a terrace house in Johor Bahru transformed into a distinctive modern home, with its architecture, facade and interior designed by our studio. If you are extending a terrace house, our guide to <a href="/blog/double-storey-terrace-house-malaysia">double-storey terrace house design</a> explains the setbacks, air wells and party wall rules that also limit what you can add. For a semi-D or a cluster house, see our <a href="/blog/semi-d-house-malaysia">semi-D house guide</a>.</p>

<h2>Questions to settle before you extend</h2>
<ul>
  <li>Does the extension add floor area, a new roof, or a new concrete floor or wall?</li>
  <li>What setbacks apply to my lot, and how much room do they leave?</li>
  <li>Does the work touch the wall or structure I share with my neighbour, and will they sign?</li>
  <li>Does my council have ready-made sketch plans for this extension, or does it need full plans?</li>
  <li>Who will prepare and sign the drawings, and who will issue the CCC?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, sections 1, 3 and 70, Attorney General's Chambers. Section 70 is also published by the <a href="https://www.hba.org.my/laws/street/partV.htm" target="_blank" rel="noopener noreferrer">National House Buyers Association (HBA)</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-01/Garispanduan%20UBT%20kecil.pdf" target="_blank" rel="noopener noreferrer">Kerja-kerja Kecil Rumah Kediaman, Permohonan Kelulusan Ubahan Tambahan</a> (updated 2016).</li>
  <li>Majlis Bandaraya Pasir Gudang: <a href="https://www.mbpg.gov.my/sites/default/files/garis_panduan_ut_rev2.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Ubah Tambah Rumah Kediaman</a>.</li>
  <li>Majlis Perbandaran Subang Jaya: <a href="https://www.mbsj.gov.my/sites/default/files/Pindaan%20Garis%20Panduan%20Tambahan%20Dan%20Ubahsuaian%20Rumah%20Kediaman%20Sedia%20Ada%20Di%20Kawasan%20Pentadbiran%20MPSJ.pdf" target="_blank" rel="noopener noreferrer">Pindaan Garis Panduan Tambahan dan Ubahsuaian Rumah Kediaman Sedia Ada</a>.</li>
  <li>Majlis Bandaraya Petaling Jaya: <a href="https://www.mbpj.gov.my/en/node/1344" target="_blank" rel="noopener noreferrer">Building Control Department FAQ</a>.</li>
  <li>Majlis Daerah Sabak Bernam: <a href="https://www.mdsb.gov.my/images/panduan-ubah-suai-bangunan-mdsb/buku_ubah_suai_bangunan_mdsb_.pdf" target="_blank" rel="noopener noreferrer">Panduan Ubah Suai Bangunan</a>.</li>
  <li>Perbadanan Putrajaya: <a href="https://www.ppj.gov.my/storage/prosedur/164/164.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Kerja-Kerja Kecil dan Ubahsuai Bangunan Kediaman</a>.</li>
  <li>Local Government Department, KPKT: <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>.</li>
</ul>
<p><em>This guide is general information, not legal advice. What your extension needs depends on your house, your lot and your council's current rules.</em></p>
`,
  },
  {
    id: "architect-fees-malaysia",
    slug: "architect-fees-malaysia",
    createdAt: "2026-11-16T00:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: eastMeetsWest,
    alternates: [{ lang: "ms", path: "/blog/yuran-arkitek-malaysia" }],
    title: "Architect Fees in Malaysia: How the LAM Minimum Fee Scale Works",
    seoTitle: "Architect Scale of Minimum Fees Malaysia: Rates and Example",
    excerpt:
      "Architect fees in Malaysia follow a legal minimum scale, the Architects (Scale of Minimum Fees) Rules 2010. For an individually designed house or a renovation, the minimum basic fee is 10% of the cost of works up to RM500,000, then a reducing percentage, paid in five stages.",
    content: `
<h2>The short answer</h2>
<p>In Malaysia, what a registered architect charges for the main design and supervision work is set by law as a minimum, not left to a free market:</p>
<ul>
  <li><strong>The rule:</strong> the Architects (Scale of Minimum Fees) Rules 2010, made by the Board of Architects Malaysia (<em>Lembaga Arkitek Malaysia</em>, LAM) under the Architects Act 1967. They have applied since 1 March 2010.</li>
  <li><strong>The basis:</strong> a percentage of the cost of works (what the building costs to build), on a reducing scale: the bigger the project, the lower the percentage.</li>
  <li><strong>A house:</strong> an individually designed house and renovation works are in the highest category. The minimum basic fee is 10% of the cost of works up to RM500,000.</li>
  <li><strong>The floor, not the ceiling:</strong> an architect may not charge less than the scale. A higher fee, where justified by the practice's special expertise, experience or standing, is allowed only with the client's prior agreement.</li>
</ul>
<p>This guide explains how the scale works so you can read an architect's fee proposal. It is about the law's minimum, not about our own fees. It is also available in Bahasa Malaysia: <a href="/blog/yuran-arkitek-malaysia">Yuran Arkitek di Malaysia</a>.</p>

<h2>What "cost of works" means</h2>
<p>The fee is a percentage of the cost of works, which the rules define as the total cost of everything designed or allowed for to complete the building to its intended standard. Which figure is used depends on the stage:</p>
<ul>
  <li><strong>Before tenders:</strong> the latest cost estimate accepted by the client.</li>
  <li><strong>After tenders:</strong> the lowest acceptable tender, less the contingency sum.</li>
  <li><strong>Completed works:</strong> the contract sum, or the final cost including variations.</li>
</ul>
<p>It does <strong>not</strong> include the cost of the land, interest during construction, the cost of raising the money, your own administrative costs, or operating equipment that is not an integral part of the building.</p>

<h2>Which category your project is in</h2>
<p>The rules sort buildings into three categories of complexity, each with its own scale:</p>
<ul>
  <li><strong>Category 1, exceptional character and complexity:</strong> includes individually designed houses and renovation works.</li>
  <li><strong>Category 2, average complexity:</strong> includes housing estates, shop houses, blocks of flats and apartments, and office buildings.</li>
  <li><strong>Category 3, the simplest utilitarian buildings.</strong></li>
</ul>
<p>So a one-off family home designed for your own lot, or a renovation of your house, is category 1.</p>

<h2>The minimum scale for category 1</h2>
<ul>
  <li><strong>Up to RM500,000:</strong> 10% of the cost of works.</li>
  <li><strong>RM500,001 to RM1,000,000:</strong> RM50,000 plus 9.25% of the cost above RM500,000.</li>
  <li><strong>RM1,000,001 to RM2,000,000:</strong> RM96,250 plus 8.5% of the cost above RM1,000,000.</li>
  <li><strong>RM2,000,001 to RM4,000,000:</strong> RM181,250 plus 7.75% of the cost above RM2,000,000.</li>
</ul>
<p>For comparison, category 2 starts at 7.5% of the cost up to RM500,000, and category 3 at 5% up to RM1,000,000.</p>

<h2>A worked example</h2>
<p>Take an individually designed house with a cost of works of RM800,000 (category 1):</p>
<ul>
  <li>RM50,000 for the first RM500,000;</li>
  <li>plus 9.25% of the RM300,000 above it, which is RM27,750;</li>
  <li><strong>minimum basic fee: RM77,750</strong>, about 9.7% of the cost of works.</li>
</ul>
<p>The Malaysian Institute of Architects (PAM) publishes a ready reckoner with the same results: RM50,000 at RM500,000, RM77,750 at RM800,000, RM96,250 at RM1 million and RM181,250 at RM2 million.</p>
<p>This is an example of the legal minimum, not a quote. Your architect's proposal sets out the actual fee for your project.</p>

<h2>What the basic fee covers, and when you pay it</h2>
<p>The basic fee covers five phases of work. The rules set how much of the total fee is due when each phase is complete:</p>
<ol>
  <li><strong>Schematic design (15%):</strong> taking your brief, sketch designs, a first cost estimate and, where needed, the planning submission.</li>
  <li><strong>Design development (30%):</strong> developing the design so other consultants can start, and the working drawings submitted for building plan approval.</li>
  <li><strong>Contract documentation (25%):</strong> detailed drawings, tender documents, evaluating the tenders and preparing the building contract.</li>
  <li><strong>Contract implementation and management (25%):</strong> instructing the contractor, inspecting the works on site and issuing the certificate of practical completion.</li>
  <li><strong>Final completion (5%):</strong> the Certificate of Completion and Compliance (CCC), as-built drawings, the certificate of making good defects and the final account.</li>
</ol>
<p>In the RM800,000 example, that is RM11,662.50, RM23,325, RM19,437.50, RM19,437.50 and RM3,887.50. The architect may also bill monthly or at agreed intervals, so long as the total at the end of each phase matches these shares.</p>
<p>If an architect is engaged only for the last two phases (taking over a project already designed), the fee for those phases goes up by 30%.</p>

<h2>What is charged on top</h2>
<ul>
  <li><strong>Reimbursable expenses:</strong> printing and copying drawings, courier and postage you ask for, travel and accommodation, and advertising tenders. You get one free set of documents at each phase.</li>
  <li><strong>Other consultants:</strong> the architect advises which other consultants your project needs and coordinates their work. Unless agreed otherwise, you engage and pay them yourself.</li>
  <li><strong>Supplementary and additional services:</strong> work outside the basic phases. Interior design (a supplementary service) has its own minimum of 10% of its cost of works; landscape design (15%) and project management (3.5%) are additional services with their own minimums.</li>
  <li><strong>Tax:</strong> any service tax on the architect's services is charged to you.</li>
</ul>

<h2>If the project stops</h2>
<p>If a project is abandoned or deferred, the architect is paid in full for the phases completed and a portion for the phase in progress. The architect's fee is also not reduced because a contractor pays you penalties or liquidated damages for delay.</p>

<h2>Agree the fee in writing</h2>
<p>Under the Architects Rules 1996, an architect may only agree architectural services according to the minimum fee scale, LAM's conditions of engagement and its standard memorandum of agreement, unless the Board allows otherwise. The architect must also get your written agreement to the fee within 60 days of notifying you of it. Ask for the fee, the services and the payment stages in writing before work starts.</p>
<p>For a small house, a registered Building Draughtsman (<em>pelukis pelan</em>) is an alternative with a different fee basis. Read <a href="/blog/pelukis-pelan-vs-architect-malaysia">Pelukis Pelan or Architect?</a> for which projects each may submit.</p>

<h2>How we work through the phases</h2>
<p>At HIDI Lau Architect, the early phases follow the process on our <a href="/services/architectural-design/">architectural design service</a> page: site analysis and design feasibility, space planning and layout, a conceptual design direction, floor plans and elevations, refinement from your feedback, materials and facade, functional planning for daily use, and coordination between the design, the structure and the authorities' requirements. Our <a href="/services/authority-submissions/">authority submissions</a> work then carries the plans through council approval, and the final phase ends with the CCC (see <a href="/blog/certificate-of-completion-and-compliance-malaysia">our CCC guide</a>).</p>
<p>The photo above is <a href="/project/east-meets-west/">The East Meets West</a>, a home in Johor Bahru where we designed the full interior, including the bespoke joinery.</p>

<h2>Questions to ask before you appoint an architect</h2>
<ul>
  <li>Is the architect registered with LAM, and is the practice a registered architectural consultancy practice?</li>
  <li>Which category is my project in, and what cost of works is the fee based on today?</li>
  <li>Which services are in the basic fee, and which are supplementary or additional (interior design, landscape)?</li>
  <li>Which other consultants will I need, and who appoints and pays them?</li>
  <li>When is each payment due, and which expenses are reimbursed on top?</li>
</ul>
<p>Planning a <a href="/blog/build-house-on-own-land-malaysia">house on your own land</a> or a <a href="/blog/house-renovation-malaysia">renovation</a>? Those guides set out the approvals step by step.</p>

<h2>Sources</h2>
<ul>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/LAM%20-%20Architects-Scale%20of%20Minimum%20Fees-Rule%202010.pdf" target="_blank" rel="noopener noreferrer">Architects (Scale of Minimum Fees) Rules 2010, P.U.(A) 53/2010</a>, rules 1, 2, 3, 4, 8 to 12, 23, 24, 25, 27, 29, 30 and the Schedule.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/Architect%20Rules%201996%20-%20Amendment%202022.pdf" target="_blank" rel="noopener noreferrer">Architects Rules 1996, incorporating amendments up to October 2022</a>, rule 29 and the Third Schedule, Part One, paragraphs 2, 4 and 7.</li>
  <li>Pertubuhan Akitek Malaysia (PAM): <a href="https://www.pam.org.my/images/resources/practice_notes/Ready_Reckoner_fee-prac_notes.pdf" target="_blank" rel="noopener noreferrer">Ready Reckoner for Architects Fee, PAM Practice Notes 2-2020 (October 2020)</a>.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Architects Act 1967 (Act 117)</a>, sections 4(1)(d) and 35.</li>
</ul>
<p><em>This guide is general information about the minimum fee scale, not legal advice or a fee quote. The fee for your project is set out in your architect's written proposal and agreement.</em></p>
`,
  },
  {
    id: "bungalow-house-design-malaysia",
    slug: "bungalow-house-design-malaysia",
    createdAt: "2026-11-08T21:30:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: kluangFarmhouse,
    title: "Bungalow House Design in Malaysia: The Rules That Shape Your Floor Plan",
    seoTitle: "Bungalow House Design Malaysia: Rules, Layout and 3 Examples",
    excerpt:
      "A bungalow design starts with how you live, but the lot and the rules decide what fits: setbacks of about 20 feet at the front and 10 feet at the sides and rear, up to three storeys, and minimum room sizes, ceiling heights and windows set by the building by-laws.",
    content: `
<h2>The short answer</h2>
<p>A good bungalow design (<em>reka bentuk rumah banglo</em>) starts with how your family lives, but four things decide what can actually fit on your lot:</p>
<ul>
  <li><strong>Setbacks:</strong> the national housing planning guideline asks a detached house to stand at least 6.1 metres (20 feet) from the front boundary and 3.0 metres (10 feet) from the side and rear boundaries.</li>
  <li><strong>Height:</strong> both the national guideline and Majlis Bandaraya Johor Bahru's guideline allow a detached house of up to three storeys.</li>
  <li><strong>Rooms:</strong> the Uniform Building By-Laws 1984 set minimum room sizes, ceiling heights and window areas for every house.</li>
  <li><strong>Your council and title:</strong> the local plan, your land title and your council's own guideline can change these numbers for your lot.</li>
</ul>
<p>This guide covers detached houses (<em>rumah sesebuah</em>) in Peninsular Malaysia, with Johor Bahru as the example.</p>

<h2>Start with the brief, not the facade</h2>
<p>Before any drawing, write down how the house will be used:</p>
<ul>
  <li>Who lives there now, and who may live there in ten years (parents moving in, children leaving)?</li>
  <li>Which rooms you use every day, and which only for guests or festivals.</li>
  <li>Whether anyone needs a bedroom on the ground floor.</li>
  <li>How many cars need to park inside the gate.</li>
  <li>Which rooms should open to the garden, and which need privacy from the road and the neighbours.</li>
</ul>
<p>A clear brief keeps the design from growing rooms you will not use.</p>

<h2>Setbacks: how much of the lot you can build on</h2>
<p>A setback (<em>anjakan bangunan</em>) is the distance the house must keep from each boundary. The national Housing Planning Guideline (<em>Garis Panduan Perancangan Perumahan</em>) sets these minimums for a standard detached house:</p>
<ul>
  <li><strong>Front:</strong> 6.1 metres (20 feet).</li>
  <li><strong>Side and rear:</strong> 3.0 metres (10 feet) from the wall to the boundary, and 2.0 metres (6.5 feet) from the edge of the roof to the boundary.</li>
  <li><strong>Corner lot, side facing the road:</strong> 6.1 metres (20 feet) from the wall to the road reserve.</li>
  <li><strong>Car porch:</strong> its front end must stay at least 3.05 metres (10 feet) from the front boundary.</li>
</ul>
<p>Majlis Bandaraya Johor Bahru's own planning guideline for a detached house uses the same figures: 20 feet at the front and on a side facing a road reserve, and 10 feet at the side and rear.</p>
<p><strong>A worked example:</strong> the national guideline's minimum lot for a standard detached house is 50 feet by 75 feet. Take away 10 feet on each side, 20 feet at the front and 10 feet at the rear, and the walls of the house must fit within about 30 feet by 45 feet, or 1,350 square feet per floor, before your council's other conditions. On a lot like this, more space has to come from another storey, not a wider footprint. A house joined to its neighbour on one side follows different figures: see our <a href="/blog/semi-d-house-malaysia">semi-D house guide</a>.</p>

<h2>How many storeys</h2>
<p>The national guideline allows landed houses of up to three storeys, not counting a floor below road level, with no more than 18.3 metres (60 feet) from the ground to the roof. Majlis Bandaraya Johor Bahru's guideline also allows a detached house of up to three storeys, but counts a sub-basement as one of them.</p>

<h2>What the building by-laws ask of every room</h2>
<p>The Uniform Building By-Laws 1984 set minimums that apply to every house, however large:</p>
<ul>
  <li><strong>Room sizes (by-law 42):</strong> the first habitable room must be at least 11 square metres, the second at least 9.3 square metres and every other one at least 6.5 square metres. Every habitable room must be at least 2 metres wide. A kitchen must be at least 4.5 square metres and 1.5 metres wide. Bathrooms, toilets, open verandahs, terraces and garages do not count as habitable rooms.</li>
  <li><strong>Ceiling heights (by-law 44):</strong> at least 2.5 metres for living rooms and bedrooms, 2.25 metres for kitchens and 2 metres for bathrooms, porches, balconies, verandahs and garages.</li>
  <li><strong>Daylight and fresh air (by-law 39):</strong> each room needs windows with a total area of at least 10% of its floor area, and openings that let air pass freely of at least 5% of its floor area. Each bathroom or toilet needs openings of at least 0.2 square metres.</li>
</ul>
<p>These are minimums, not targets, and they are what your plans are checked against.</p>

<h2>How we design a bungalow</h2>
<p>At HIDI Lau Architect, we study the site, the surrounding environment, the way you live, the flow between spaces, natural light, ventilation, materials and long-term use before we shape the design. Our architectural design work covers:</p>
<ol>
  <li>site analysis and design feasibility;</li>
  <li>space planning and layout development;</li>
  <li>conceptual design direction;</li>
  <li>floor plans and elevations;</li>
  <li>design refinement based on your feedback;</li>
  <li>material and facade consideration;</li>
  <li>functional planning for daily use;</li>
  <li>coordination between design, structure and authority requirements.</li>
</ol>
<p>Three of our own bungalows show how the brief and the site shape the result:</p>
<ul>
  <li><a href="/project/indah-putra/">Indah Putra Bungalow</a>, Johor Bahru: the challenge was a home that feels spacious and calm without excessive square footage, through proportion, natural light and the way indoor rooms open to outdoor spaces.</li>
  <li><a href="/project/horizon-hills/">Horizon Hills</a>, Johor Bahru: a home in a gated township that had to stand apart from its neighbours while respecting the community's wider architectural character.</li>
  <li><a href="/project/kluang-resort-farmhouse/">Kluang Resort Farmhouse</a>, Kluang (pictured above): pitched rooflines, natural timber and an honest material palette, with the comfort of a contemporary home.</li>
</ul>
<p>The same care goes into the details: the alignment of materials, the proportion of openings, the built-in features and the finishing quality. See our <a href="/services/craftsmanship/">detail design and craftsmanship</a> approach.</p>

<h2>From design to approval</h2>
<p>Once the design is settled, the plans must be submitted to your council by a qualified person, and a registered Building Draughtsman may only submit plans for buildings of up to two storeys and 300 square metres of built-up floor area. A bungalow above either limit needs a Professional Architect or a Professional Engineer to submit it. Read <a href="/blog/pelukis-pelan-vs-architect-malaysia">Pelukis Pelan or Architect?</a> for who may submit, and <a href="/blog/build-house-on-own-land-malaysia">Building a House on Your Own Land in Malaysia</a> for the approvals in order, from the land title to the Certificate of Completion and Compliance (CCC).</p>

<h2>Questions to settle before the first sketch</h2>
<ul>
  <li>What are my lot's width and depth, and is it a corner lot?</li>
  <li>What do my land title and my council's local plan allow on this lot?</li>
  <li>How many rooms do we need now, and in ten years?</li>
  <li>Who will design the house, submit the plans and certify the CCC?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Jabatan Perancangan Bandar dan Desa Semenanjung Malaysia (now PLANMalaysia): <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2021-12/GP_Perumahan.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan Perumahan (2014)</a>, sections 8.2.1 (lot size), 8.2.4 (setbacks, table 8.6) and 8.2.5 (height, table 8.8).</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/GARIS%20PANDUAN%20PERUMAHAN_GP%20PERANCANGAN%20MBJB.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan: Perumahan</a>, PR 01 Rumah Sesebuah.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984, incorporating amendments up to 2021</a>, by-laws 2, 39, 42 and 44, Local Government Department, KPKT.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2019-06/1a.%20Uniform%20Building%20By-Laws%201984-K.GN_.5178_1984.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984 as gazetted (G.N. 5178/1984)</a>, by-laws 2, 39, 42 and 44, Local Government Department, KPKT.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Architects Act 1967 (Act 117)</a>, section 24.</li>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, section 70, Attorney General's Chambers.</li>
</ul>
<p><em>This guide is general information, not legal advice. What your lot allows depends on your land title, the local plan and your council's current guideline.</em></p>
`,
  },
  {
    id: "pelukis-pelan-vs-architect-malaysia",
    slug: "pelukis-pelan-vs-architect-malaysia",
    createdAt: "2026-11-01T18:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: suteraTerrace,
    title: "Pelukis Pelan or Architect? Who May Submit Your Building Plans in Malaysia",
    seoTitle: "Pelukis Pelan vs Architect: Who May Submit Building Plans",
    excerpt:
      "A pelukis pelan can draw your plans, but only a qualified person may submit them to the council. A registered building draughtsman may submit plans only for buildings up to two storeys and 300 square metres, in the council areas on their registration; anything bigger is beyond their limits.",
    content: `
<h2>The short answer</h2>
<p>In everyday Malay, a <em>pelukis pelan</em> is anyone who draws building plans. Drawing the plans and submitting them to the council for approval are two different things:</p>
<ul>
  <li><strong>Only a qualified person may submit building plans</strong>: a Professional Architect, a Professional Engineer or a building draughtsman registered under the law.</li>
  <li><strong>A registered Building Draughtsman</strong> (<em>pelukis pelan bangunan berdaftar</em>), registered with the Board of Architects Malaysia (LAM), may submit plans only for buildings of up to two storeys with a total built-up floor area of no more than 300 square metres (about 3,230 square feet), and only to the councils named in their registration.</li>
  <li><strong>The Board stopped registering new Building Draughtsmen in 2015</strong>, so the ones practising today were registered on or before 31 December 2015.</li>
  <li><strong>Anything bigger</strong>, such as a three-storey house or a bungalow above 300 square metres, is beyond a Building Draughtsman's limits.</li>
</ul>
<p>This guide covers building plans for houses in Peninsular Malaysia.</p>

<h2>Who may submit building plans</h2>
<p>Under section 70 of the Street, Drainage and Building Act 1974 (Act 133), anyone who intends to erect a building must have the plans submitted to the local authority by a principal submitting person or a submitting person. Both must be a "qualified person", which the Act defines as a Professional Architect, a Professional Engineer or a building draughtsman registered under any written law. The Uniform Building By-Laws 1984 repeat the rule: every plan, drawing or calculation for a building is submitted by a principal submitting person or a submitting person.</p>
<p>So a pelukis pelan who is not registered may help draw your house, but cannot be the one who submits it. Under section 20 of the Architects Act 1967 (Act 117), no one may practise as, or call themselves, a Building Draughtsman unless they are registered.</p>

<h2>What a registered Building Draughtsman may submit</h2>
<p>Section 24 of the Architects Act sets the limits:</p>
<ul>
  <li><strong>Size:</strong> plans of buildings not exceeding two storeys in height, with a total built-up floor area of no more than three hundred square metres. The limit counts any one project, or a series of projects in the same development by the same client, so a bigger house cannot be split into smaller submissions for the same owner.</li>
  <li><strong>Place:</strong> plans may be submitted only to, and within the limits of, the building authority for which area the draughtsman's registration was approved. The approved areas are written on the certificate of registration.</li>
  <li><strong>Practice:</strong> a Building Draughtsman may not practise under the name of a limited company, and a person employed by a limited company, a building contractor, a manufacturer or a commercial firm cannot be registered.</li>
</ul>
<p>The Architects Rules 1996 add that a Building Draughtsman must not sign drawings, plans or specifications for an approval unless they, their employees or people under their supervision prepared them.</p>

<h2>Why there are no new Building Draughtsmen</h2>
<p>The Architects (Amendment) Act 2015 (Act A1480) deleted the section on registering Building Draughtsmen; the Bill's explanatory statement says the change was made to discontinue new registration. The Act now defines a Building Draughtsman as one registered with the Board on or before 1 June 2015, or registered or deemed registered on or before 31 December 2015. Those already registered may keep practising and renew their registration every year.</p>

<h2>What an Architect may submit</h2>
<p>Under section 8 of the Architects Act, an Architect is entitled to submit plans or drawings to any person or authority in Malaysia. The two-storey, 300 square metre and council-area limits in section 24 apply to Building Draughtsmen, not to Architects. Only a registered Architect may use the title "Architect" and the abbreviation "Ar." before their name.</p>

<h2>Questions to ask before you hire</h2>
<ul>
  <li>Are you a Professional Architect, a Professional Engineer or a registered Building Draughtsman? Can I see your certificate of registration?</li>
  <li>If you are a Building Draughtsman, does your registration cover my council?</li>
  <li>Is my house within two storeys and 300 square metres of built-up floor area, including any later phases?</li>
  <li>Who will sign the drawings, and did that person, their staff or people under their supervision prepare them?</li>
</ul>

<h2>How we handle submissions</h2>
<p>HIDI Lau Architect is led by Ar. Hidi Lau Wei Lin, an Architect registered with the Board of Architects Malaysia (LAM). <a href="/project/sutera-terrace/">Sutera Terrace Corner</a> in Johor Bahru, pictured above, is one of our homes: a corner terrace reimagined with a clean contemporary language, with the architecture, interior and facade designed by our studio.</p>
<p>Our <a href="/services/authority-submissions/">authority submissions</a> work runs alongside the design: preparing the submission drawings, coordinating the other consultants the submission needs, building plan submission support, liaising with the local authority where required, and follow-up and revisions when they are needed.</p>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, sections 1, 3 and 70, Attorney General's Chambers.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>, by-laws 2 and 3, Local Government Department, KPKT.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Architects Act 1967 (Act 117), incorporating amendments up to February 2015</a>, sections 2, 7, 8, 20, 21 and 24, and section 23 of the Architects (Amendment) Act 2015.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/Architect%20Rules%201996%20-%20Amendment%202022.pdf" target="_blank" rel="noopener noreferrer">Architects Rules 1996, incorporating amendments up to October 2022</a>, rule 25 and the Code of Conduct for Building Draughtsmen.</li>
  <li><a href="https://www.cljlaw.com/files/bills/pdf/2014/MY_FS_BIL_2014_21.pdf" target="_blank" rel="noopener noreferrer">Architects (Amendment) Bill 2014</a>, clauses 23 and 25 and the explanatory statement.</li>
</ul>
<p><em>This guide is general information, not legal advice. Check a person's registration with the Board of Architects Malaysia before you hire.</em></p>
`,
  },
  {
    id: "house-renovation-malaysia",
    slug: "house-renovation-malaysia",
    createdAt: "2026-10-30T17:30:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: iconicTerrace,
    alternates: [
      { lang: "zh", path: "/blog/zhuangxiu-malaysia" },
      { lang: "ms", path: "/blog/renovate-rumah-malaysia" },
    ],
    title: "House Renovation in Malaysia: Which Permit You Need and When an Architect Must Submit",
    seoTitle: "Minor Renovation Permit Malaysia: When Do You Need Plans?",
    excerpt:
      "Renovating a house in Malaysia usually needs the local council's permission before work starts. Small works go through a minor works permit; extensions and structural changes need plans submitted by an architect or another principal submitting person, and a CCC at the end.",
    content: `
<h2>The short answer</h2>
<p>Renovating a house in Malaysia (<em>renovation rumah</em> or <em>ubahsuai rumah</em>) usually needs your local council's permission before work starts. How much paperwork you need depends on what you change:</p>
<ul>
  <li><strong>Small works that leave the structure alone</strong>, such as new floor or roof finishes, doors or windows, usually go through the council's minor works permit (<em>permit kerja kecil</em>).</li>
  <li><strong>Extensions and structural changes</strong>, such as more floor area, a loft or mezzanine, a new roof or rebuilding part of the house, need approved plans. The plans are submitted by an architect or another principal submitting person, and the work ends with a Certificate of Completion and Compliance (CCC).</li>
</ul>
<p>Each council draws the line in its own way, so check your council's list before you hire a contractor. This guide covers landed houses (terrace, semi-detached and bungalow) in Peninsular Malaysia. It is also available in Bahasa Malaysia: <a href="/blog/renovate-rumah-malaysia" hreflang="ms" lang="ms">Renovate Rumah di Malaysia</a>, and in Chinese: <a href="/blog/zhuangxiu-malaysia" hreflang="zh" lang="zh">马来西亚房屋装修指南</a>.</p>

<h2>What the law says</h2>
<p>Under section 70(1) of the Street, Drainage and Building Act 1974 (Act 133), no one may erect a building without the local authority's prior written permission. The Act counts an extension as "erecting" a building: under section 70(16), anyone who adds to or alters an existing building in a way that involves new foundations, or a new, partly new or bigger structure or roof on existing walls or foundations, is treated as erecting a building.</p>
<p>Councils apply this to renovations. Majlis Bandaraya Petaling Jaya, for example, states that any addition or renovation made without the council's prior permission, or built differently from the approved plans, goes against section 70.</p>

<h2>Three levels of approval</h2>
<p>Councils sort renovation work into levels. The names differ from council to council, but the pattern is similar. Majlis Daerah Sabak Bernam's renovation guide, for example, uses three categories:</p>
<ol>
  <li><strong>A small works permit</strong> (<em>Permit Binaan Sementara</em>) for minimal work, such as painting, panel ceilings, factory-made grilles, and floor or wall tiles up to 6.5 square metres.</li>
  <li><strong>A renovation permit</strong> (<em>Permit Pelan 24 Jam</em>) for work such as changes or repairs to existing fences and walls, drains, finishes that change the facade, piping, sanitary fittings, built-in cabinets and tiling over 6.5 square metres.</li>
  <li><strong>Approved plans through the council's One Stop Centre (OSC), and a CCC</strong>, for work such as an extension adding more than 6.5 square metres, a new loft or mezzanine floor, demolishing and rebuilding part of the house, building or rebuilding a roof, building a boundary wall, or any addition or change that affects or may affect drainage and sanitation.</li>
</ol>
<p>Majlis Bandaraya Petaling Jaya makes a similar split: a minor works permit for work that does not change the existing structure, such as new roof, floor, door or window finishes, which the owner can apply for; and an additions and alterations plan approval for work that adds to the existing structure.</p>
<p>Some councils go further. In Putrajaya, Perbadanan Putrajaya does not allow renovations that change a house's facade at all, and allows added structures only as timber pergolas with polycarbonate roofs.</p>
<p><strong>Interior work can need a permit too.</strong> Sabak Bernam's guide puts piping, sanitary fittings and built-in cabinets under its renovation permit, and Putrajaya's guideline counts interior finishes and changes to plumbing and wiring as renovation.</p>

<h2>In Johor Bahru: MBJB's minor renovation permit</h2>
<p>In Johor Bahru, Majlis Bandaraya Johor Bahru (MBJB) handles minor renovations as a plan permit application (<em>Permohonan Pelan Permit, Kerja Ubahsuai Kecil</em>) made through OSC 3.0 Plus Online. Its checklist asks for:</p>
<ul>
  <li>renovation plans signed by the owner and by an architect, registered draughtsman or consulting engineer, with their practice stamp;</li>
  <li>a formal application letter;</li>
  <li>copies of the latest assessment (<em>cukai harta</em>) and quit rent (<em>cukai tanah</em>) receipts and of the land title;</li>
  <li>colour photographs of the site;</li>
  <li>a copy of the house's CCC or Certificate of Fitness (CF).</li>
</ul>
<p>So in Johor Bahru, even a minor renovation starts with drawings signed by a qualified professional.</p>

<h2>Extensions and structural changes: plans by a principal submitting person</h2>
<p>For work that needs approved plans, section 70(2) of Act 133 and the Uniform Building By-Laws 1984 require the plans to be submitted by a principal submitting person or a submitting person: a professional architect, a professional engineer or a registered building draughtsman. Majlis Bandaraya Petaling Jaya tells homeowners to appoint a consultant to submit the application before any building work starts.</p>
<p>Councils also ask for more than drawings:</p>
<ul>
  <li><strong>Structural drawings.</strong> Putrajaya asks for structural plans and calculations certified by a registered structural engineer when the work involves reinforced concrete or changes the original structure. Sabak Bernam asks for architect's plans and reinforced concrete plans for its third category.</li>
  <li><strong>Your neighbour's consent.</strong> Putrajaya asks for a no-objection letter from the neighbours when the work touches the part of the house next to theirs, and Sabak Bernam asks for the neighbour's consent letter for its second and third categories.</li>
  <li><strong>Planning permission, where it applies.</strong> Petaling Jaya notes that if the work raises planning issues, planning permission (<em>kebenaran merancang</em>) must be approved first.</li>
</ul>

<h2>When the work is finished: the CCC</h2>
<p>For renovation work built under approved plans, the principal submitting person supervises the work and issues the Certificate of Completion and Compliance (CCC) at the end. The CCC is issued by the principal submitting person, not by the council. Read more in our <a href="/blog/certificate-of-completion-and-compliance-malaysia">guide to the CCC in Malaysia</a>.</p>

<h2>If you renovate without approval</h2>
<p>Under section 70(11) of Act 133, altering a building without the local authority's prior written permission is an offence with a fine of up to RM25,000, and on the council's application a Magistrate's Court will order the building to be altered or demolished. Where no court case has been brought and the plans are submitted afterwards, section 70(14) requires a payment of five to twenty times the normal fees before the council will accept the plans.</p>
<p>Getting the approval first is cheaper and faster than putting things right later.</p>

<h2>How we handle renovations</h2>
<p>HIDI Lau Architect takes on structural renovations, architectural additions and interior transformations for landed homes, including bungalows, semi-detached homes and link houses. <a href="/project/iconic-terrace/">The Iconic Terrace</a> in Johor Bahru, pictured above, is one of them: a terrace house transformed into a distinctive modern home with striking facade detailing, generous interior volumes and a refined material palette, with the architecture, facade and interior designed by our studio. For the lot rules, by-laws and design moves that shape a terrace house, see our guide to <a href="/blog/double-storey-terrace-house-malaysia">double-storey terrace house design</a>. For a house that shares one wall, see our <a href="/blog/semi-d-house-malaysia">semi-D house guide</a>.</p>
<p>On a renovation, our <a href="/services/authority-submissions/">authority submissions</a> work runs alongside the design: preparing the submission drawings, coordinating the other consultants the submission needs, liaising with the council where required, and follow-up and revisions when they are needed. Because the design and the submissions are planned together, the renovation you approve on paper is one the council can approve too.</p>

<h2>Questions to settle before you renovate</h2>
<ul>
  <li>Does the work add floor area, or touch the structure, the roof, the facade or the wall you share with a neighbour?</li>
  <li>Which permit or approval does my council ask for this kind of work?</li>
  <li>Who will prepare and sign the drawings, and who will submit them?</li>
  <li>Will the work need a CCC when it is finished?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, sections 1, 3 and 70, Attorney General's Chambers. Section 70 is also published by the <a href="https://www.hba.org.my/laws/street/partV.htm" target="_blank" rel="noopener noreferrer">National House Buyers Association (HBA)</a>.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>, by-laws 2 and 3, Local Government Department, KPKT.</li>
  <li>Majlis Bandaraya Petaling Jaya: <a href="https://www.mbpj.gov.my/en/node/1344" target="_blank" rel="noopener noreferrer">Building Control Department FAQ</a>.</li>
  <li>Majlis Daerah Sabak Bernam: <a href="https://www.mdsb.gov.my/images/panduan-ubah-suai-bangunan-mdsb/buku_ubah_suai_bangunan_mdsb_.pdf" target="_blank" rel="noopener noreferrer">Panduan Ubah Suai Bangunan</a>.</li>
  <li>Perbadanan Putrajaya: <a href="https://www.ppj.gov.my/storage/prosedur/164/164.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Kerja-Kerja Kecil dan Ubahsuai Bangunan Kediaman</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-01/Borang%20Senarai%20Semak%20Permohonan%20Pelan%20Permit%20(Kerja%20Ubahsuaian%20Kecil)%20-MBJBOSCUTP2_14_Dec2022%20(1).pdf" target="_blank" rel="noopener noreferrer">checklist, plan permit for minor renovation work</a>.</li>
  <li>Local Government Department, KPKT: <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>.</li>
</ul>
<p><em>This guide is general information, not legal advice. What your renovation needs depends on your house, the work and your council's current rules.</em></p>
`,
  },
  {
    id: "build-house-on-own-land-malaysia",
    slug: "build-house-on-own-land-malaysia",
    createdAt: "2026-10-26T15:45:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: indahPutraBungalow,
    alternates: [{ lang: "ms", path: "/blog/bina-rumah-atas-tanah-sendiri" }],
    title: "Building a House on Your Own Land in Malaysia: The Approvals, Step by Step",
    seoTitle: "Building a House on Your Own Land in Malaysia",
    excerpt:
      "Building on your own land (bina rumah atas tanah sendiri) needs land whose title allows a house, planning permission or an exemption, approved building plans and, at the end, a CCC. This guide explains each approval in order and who handles it.",
    content: `
<h2>The short answer</h2>
<p>To build a house on your own land in Malaysia (<em>bina rumah atas tanah sendiri</em>), four things must line up:</p>
<ol>
  <li>your land title must allow a house;</li>
  <li>you need planning permission (<em>kebenaran merancang</em>), unless your council exempts the house;</li>
  <li>your building plans must be approved by the local council before work starts (<em>kelulusan pelan bangunan</em>);</li>
  <li>when the house is finished, it needs a Certificate of Completion and Compliance (CCC) before anyone moves in.</li>
</ol>
<p>This guide covers Peninsular Malaysia. Sabah and Sarawak have their own land and planning laws. It is also available in Bahasa Malaysia: <a href="/blog/bina-rumah-atas-tanah-sendiri">Bina Rumah Atas Tanah Sendiri</a>.</p>

<h2>Step 1: Check what your land title allows</h2>
<p>Under the National Land Code, land in Peninsular Malaysia carries one of three categories of land use: "agriculture", "building" or "industry". Your title also carries conditions, some written on the title (express conditions) and some implied by the Code.</p>
<ul>
  <li><strong>Building land:</strong> the usual category for a house, as long as the express conditions on your title allow residential use.</li>
  <li><strong>Agriculture land:</strong> the Code lets the owner, or someone lawfully living on the land, build a dwelling house on it, as long as the house takes up no more than one-fifth of the land or two hectares, whichever is smaller, and the title's express conditions do not say otherwise.</li>
  <li><strong>Anything else:</strong> the owner can apply to the State Authority under section 124 of the Code to change the category or conditions of the land (<em>ubah syarat</em> or <em>tukar syarat</em>). In Johor, these applications are handled by the state's Land and Mines Office (Pejabat Tanah dan Galian).</li>
</ul>
<p><strong>Tip:</strong> read the category and the express conditions on your title before you pay for any design work. They decide what can be built.</p>

<h2>Step 2: Planning permission (kebenaran merancang)</h2>
<p>Under section 19 of the Town and Country Planning Act 1976 (Act 172), no one other than a local authority may start any development without planning permission. "Development" includes building on land.</p>
<p>There is an important exception for a single house. Under PLANMalaysia's guideline on exemption from planning permission (ExPA), adopted by councils such as Majlis Bandaraya Johor Bahru, a new detached house of no more than 3 storeys can be exempt, for example when it sits on a lot with a valid title in an area zoned for housing in the local plan, the land's express condition is residential, the site has access and the land matters are settled, and no hill cutting or filling is involved.</p>
<p>Exempt or not, the house still needs approved building plans (Step 3). Your architect checks with the council which route applies to your lot.</p>

<h2>Step 3: Building plan approval (kelulusan pelan bangunan)</h2>
<p>Under section 70 of the Street, Drainage and Building Act 1974 (Act 133), no one may put up a building without the local authority's prior written permission. The plans must be submitted by a principal submitting person or a submitting person: a qualified person, meaning a professional architect, a professional engineer or a registered building draughtsman. The Uniform Building By-Laws 1984 set out how the plans are submitted.</p>
<p>Councils in Peninsular Malaysia receive these applications through their One Stop Centre (<em>Pusat Setempat</em>, OSC), which coordinates the development applications a project needs. In Johor Bahru, that is the OSC unit of Majlis Bandaraya Johor Bahru.</p>

<h2>Step 4: Construction, supervised</h2>
<p>Construction starts only after the approvals are in place. During construction, the principal submitting person must supervise the work so that the house follows the approved plans and the council's technical conditions, and is safe and fit to live in. That supervision is what allows them to certify the house at the end.</p>

<h2>Step 5: The CCC before you move in</h2>
<p>The Certificate of Completion and Compliance (CCC) is issued by the principal submitting person, not by the council. The Ministry of Housing and Local Government's CCC guidance names the architect as the appropriate principal submitting person for residential projects.</p>
<p>Do not move in early. Under section 70(27) of Act 133, occupying a building, or letting someone else occupy it, without a CCC is an offence, with a fine of up to RM250,000, up to 10 years' jail, or both. Read more in our <a href="/blog/certificate-of-completion-and-compliance-malaysia">guide to the CCC in Malaysia</a>.</p>

<h2>How we handle the submissions</h2>
<p>At HIDI Lau Architect, authority submissions are a service of their own, run alongside the design. For a house on your own land, the work covers:</p>
<ol>
  <li>preparing the submission drawings;</li>
  <li>coordinating the other consultants the submission needs;</li>
  <li>building plan submission support;</li>
  <li>liaising with the local authority where required;</li>
  <li>a compliance review based on your project's requirements;</li>
  <li>the documents for the approval process;</li>
  <li>guidance on the rules that apply;</li>
  <li>follow-up and revisions when they are needed.</li>
</ol>
<p>Because the design and the submissions are planned together, the house you approve on paper is one the council can approve too. To see what an architect does from the first sketch to the CCC, read <a href="/blog/what-does-an-architect-do-malaysia">What Does an Architect Do in Malaysia?</a></p>

<h2>Questions to settle before you start</h2>
<ul>
  <li>What category and express conditions are on my land title?</li>
  <li>Does my house need planning permission, or does it qualify for the council's exemption?</li>
  <li>Who will be the principal submitting person and certify the CCC?</li>
  <li>Does my plot need any land matters settled first, such as a change of conditions?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://e-perundangan.pkns.gov.my/img/National%20Land%20Code%20Act%20828.pdf" target="_blank" rel="noopener noreferrer">National Land Code (Act 828)</a>, sections 52 (categories of land use), 115 (implied conditions, agriculture) and 124 (applying to vary category or conditions).</li>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/1684325_BI/Act%20172%20Bersih%20As%20at%201st%20June%202021.pdf" target="_blank" rel="noopener noreferrer">Town and Country Planning Act 1976 (Act 172)</a>, sections 2 and 19, Attorney General's Chambers.</li>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, sections 3 and 70, Attorney General's Chambers.</li>
  <li><a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a>, by-laws 2, 3 and 25, Local Government Department, KPKT.</li>
  <li>PLANMalaysia: <a href="https://www.mdkt.gov.my/sites/default/files/1-panduan_pelaksanaan_expa-compressed.pdf" target="_blank" rel="noopener noreferrer">Panduan Pelaksanaan Pengecualian Kebenaran Merancang (ExPA)</a>.</li>
  <li>Majlis Bandaraya Johor Bahru: <a href="https://www.mbjb.gov.my/sites/default/files/2023-02/PENGENALAN_GARIS%20PANDUAN%20PERANCANGAN%20MAJLIS%20BANDARAYA%20JOHOR%20BAHRU.pdf" target="_blank" rel="noopener noreferrer">Garis Panduan Perancangan</a> and <a href="https://www.mbjb.gov.my/sites/default/files/2025-01/Borang%20Senarai%20Semak%20Permohonan%20Kebenaran%20Merancang%202025.pdf" target="_blank" rel="noopener noreferrer">planning permission checklist (2025)</a>.</li>
  <li>KPKT: <a href="https://osc3plus.kpkt.gov.my/announcement/retrieveFile/81" target="_blank" rel="noopener noreferrer">Manual OSC 3.0 Plus</a>.</li>
  <li>Local Government Department, KPKT: <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>.</li>
  <li>Pejabat Tanah dan Galian Johor: <a href="https://ptj.johor.gov.my/piagam-pelanggan-pembangunan-tanah/" target="_blank" rel="noopener noreferrer">client charter, land development</a> (section 124 applications).</li>
  <li>Dewan Negeri Selangor: <a href="https://dewan.selangor.gov.my/question/penyelenggaraan-kawasan-rumah-lot/" target="_blank" rel="noopener noreferrer">written answer on houses on lot land</a>.</li>
  <li>Majlis Bandaraya Seberang Perai: <a href="https://www.mbsp.gov.my/db/kenyataan/2023/jun.pdf" target="_blank" rel="noopener noreferrer">press statement, June 2023</a> (section 70(27)(f) penalty).</li>
</ul>
<p><em>This guide is general information, not legal advice. What your land and house need depends on your title, the local plan and your council. Unusual title conditions are best checked with the land office or a lawyer.</em></p>
`,
  },
  {
    id: "what-does-an-architect-do-malaysia",
    slug: "what-does-an-architect-do-malaysia",
    createdAt: "2026-10-22T14:30:00Z",
    updatedAt: "2026-11-19T00:40:00Z",
    author: "HIDI Lau Architect",
    tags: "Architectural Design",
    image: horizonHills,
    title: "What Does an Architect Do in Malaysia? A Homeowner's Guide",
    seoTitle: "Architect in Malaysia: What They Do and When You Need One",
    excerpt:
      "An architect turns what you need from a building into a design that can be approved and built, then looks after your interests until it is finished. This guide explains what a registered architect does in Malaysia, stage by stage, and when you need one.",
    content: `
<h2>The short answer</h2>
<p>An architect designs your building and guides it from the first idea to the finished, certified building. In Malaysia that means studying the site and your needs, designing the building, preparing and submitting the plans to the local council for approval, coordinating the engineers and other consultants, and checking the work on site so the building matches the approved plans.</p>
<p>Throughout, the architect acts as your adviser, and as your agent when dealing with the authorities and the contractor.</p>

<h2>Who can call themselves an architect in Malaysia?</h2>
<p>The title is protected by law. Under section 7 of the Architects Act 1967 (Act 117), only a person registered as an Architect with the Board of Architects Malaysia (Lembaga Arkitek Malaysia, LAM) may describe themselves as an "Architect", use the abbreviation "Ar." before their name, set up an architectural consultancy practice, or recover fees in court for architectural consultancy services.</p>
<p>To get there, a graduate gains practical experience, passes the LAM-PAM examination, joins the Malaysian Institute of Architects (Pertubuhan Akitek Malaysia, PAM) as a corporate member, and then registers with LAM as an Architect.</p>
<p><strong>Tip:</strong> look for "Ar." before the name and confirm the registration with LAM before you appoint anyone. LAM's <a href="https://classic.lam.gov.my/registration-check" target="_blank" rel="noopener noreferrer">registration check</a> lists registered individuals and consultancy practices.</p>
<p><strong>In Malay:</strong> an architect is an <em>arkitek</em>, and the Board is Lembaga Arkitek Malaysia (LAM). The Ministry of Housing and Local Government's Malay-language CCC FAQ uses the same word.</p>
<p>You may also see titles such as "chartered architect" or "architectural consultant". In Malaysia, the title protected by law is "Architect", for a person registered with LAM. Whatever title someone uses, check for the LAM registration.</p>

<h2>Architect services and architectural consultancy: what they cover</h2>
<p>"Architect services", "architectural consultancy" and "architectural consultant" all describe the same work. The Architects Act calls it "architectural consultancy services" and lists what it covers, including:</p>
<ul>
  <li>submitting plans or drawings to any person or local authority in Malaysia;</li>
  <li>developing the design of a building, including research and concept work;</li>
  <li>surveys, reports and investigations about the site and the built environment;</li>
  <li>feasibility studies and cost estimates;</li>
  <li>preparing plans and other drawings or presentations;</li>
  <li>planning and development services such as interior design, project management, contract administration and landscaping;</li>
  <li>services to meet the statutory requirements for a building.</li>
</ul>
<p>The firm matters as well as the person. Under sections 7 and 7A of the Act, only a registered Architect may set up an architectural consultancy practice, and the practice itself must be registered with LAM and hold a certificate of registration before it can offer these services as a practice. When you compare firms, ask for both registrations.</p>

<h2>What an architect does, stage by stage</h2>
<p>This is how we run a home project at HIDI Lau Architect. The stages are the ones listed on our <a href="/services/architectural-design/">architectural design service</a> page.</p>
<ol>
  <li><strong>Site analysis and design feasibility.</strong> We study the site, its surroundings, sun and wind, and what can be built on it.</li>
  <li><strong>Space planning and layout.</strong> How you live and move through the home decides where each room goes.</li>
  <li><strong>Concept design.</strong> The overall form, mood and direction of the building.</li>
  <li><strong>Floor plans and elevations.</strong> The drawings that fix the layout and how the building looks from outside.</li>
  <li><strong>Refinement with your feedback.</strong> The design is adjusted until it fits your needs.</li>
  <li><strong>Materials and facade.</strong> Choices made for looks, upkeep and the tropical climate.</li>
  <li><strong>Planning for daily use.</strong> Storage, light, ventilation and the details that make a home easy to live in.</li>
  <li><strong>Coordination with structure and authority requirements.</strong> The design is coordinated with the engineers' work and the rules the plans must meet before they are submitted.</li>
</ol>

<h2>Approvals and the CCC</h2>
<p>Before a building can be built, its plans must be approved by the local authority. Under the Architects Act, submitting plans or drawings to a local authority is one of the architectural consultancy services an architect provides, and PAM describes the architect as your agent when submitting drawings for planning and building approvals.</p>
<p>At the end of the project, the building needs a Certificate of Completion and Compliance (CCC). It is issued by the project's Principal Submitting Person (PSP), not by the council. The PSP can be an architect, a professional engineer or a registered building draughtsman, and the Ministry of Housing and Local Government names the architect as the appropriate PSP for residential and housing projects. Read more in our <a href="/blog/certificate-of-completion-and-compliance-malaysia">guide to the CCC in Malaysia</a>, and see how we handle plan submissions on our <a href="/services/authority-submissions/">authority submissions</a> page.</p>

<h2>During construction</h2>
<p>PAM describes the architect's role during construction as calling for and awarding tenders, administering the building contract, and advising you on your rights and responsibilities towards the contractor, while dealing fairly with both sides. For the CCC, the PSP must supervise the construction and make sure the building follows the approved plans and the council's technical conditions, and is safe and fit to occupy. How we carry a design from paper to site, detail by detail, is on our <a href="/services/craftsmanship/">detail design and craftsmanship</a> page.</p>

<h2>Do you need an architect for your home?</h2>
<ul>
  <li><strong>A new house or a major extension:</strong> yes. Plans need council approval and the finished building needs a CCC signed by a PSP; for homes, that is normally the architect.</li>
  <li><strong>A renovation that changes the structure or facade:</strong> such works may need approval from your local council or building management. Ask an architect to confirm what your project needs before work starts.</li>
  <li><strong>Interior-only changes:</strong> you may only need an interior designer. See our <a href="/guides/interior-design-malaysia/">guide to interior design in Malaysia</a>.</li>
</ul>

<h2>Common questions</h2>
<h3>What is an architect called in Malay?</h3>
<p>An <em>arkitek</em>. A registered architect uses "Ar." before their name, and registration is with Lembaga Arkitek Malaysia (LAM), the Board of Architects Malaysia.</p>
<h3>Is an architectural consultant the same as an architect?</h3>
<p>Only if they are registered. In Malaysia, architectural consultancy services are provided by a registered Architect through a practice registered with LAM. A firm without that registration cannot offer them as an architectural consultancy practice.</p>
<h3>How is an architect's fee worked out?</h3>
<p>The minimum fees are set by the Architects (Scale of Minimum Fees) Rules 2010. Our <a href="/blog/architect-fees-malaysia">guide to architect fees in Malaysia</a> explains how they work and what to agree in writing.</p>

<h2>Questions to ask before you appoint an architect</h2>
<ul>
  <li>Are you registered with LAM as an Architect? Under what name?</li>
  <li>Is your practice registered with LAM as an architectural consultancy practice?</li>
  <li>Which of the stages above are included in your service?</li>
  <li>Will you act as the Principal Submitting Person and certify the CCC?</li>
  <li>Can I see completed homes similar to mine?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Laws of Malaysia: <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Architects Act 1967 (Act 117)</a>, section 2 (definitions of "architectural consultancy services" and "architectural consultancy practice"), section 7 (restrictions on unregistered persons) and section 7A (registration of architectural consultancy practices), incorporating amendments up to February 2015, published by LAM.</li>
  <li>Pertubuhan Akitek Malaysia (PAM): <a href="https://pam.org.my/42-resources/284-architectural-services.html" target="_blank" rel="noopener noreferrer">Architectural Services: process of obtaining an architect</a>.</li>
  <li>Local Government Department, Ministry of Housing and Local Government (KPKT): <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>.</li>
  <li>Lembaga Arkitek Malaysia: <a href="https://classic.lam.gov.my/registration-check" target="_blank" rel="noopener noreferrer">Registration check</a> (registered individuals and consultancy practices).</li>
</ul>
<p><em>This guide is general information, not legal advice. What a specific project needs depends on its approvals and the local authority.</em></p>
`,
  },
  {
    id: "interior-design-malaysia",
    slug: "interior-design-malaysia",
    path: "/guides/interior-design-malaysia/",
    createdAt: "2026-10-21T14:00:00Z",
    updatedAt: "2026-12-06T08:00:00Z",
    author: "HIDI Lau Architect",
    tags: "Interior Design",
    image: aorInterior,
    title: "Interior Design in Malaysia: A Homeowner's Guide to the Process",
    seoTitle: "Interior Design in Malaysia: A Homeowner's Guide",
    excerpt:
      "Interior design in Malaysia covers far more than furniture and colours: it plans how a home works, from layout and storage to lighting, materials and built-ins. This guide explains what an interior designer does, who may legally call themselves one, how to check their registration, how fees work and how a project runs from brief to handover.",
    content: `
<h2>The short answer</h2>
<p>Interior design is the planning of a building's inside spaces so they are comfortable, practical and good to look at. A good interior designer works out how you will move through a room, where things are stored, how light falls at different times of day and which materials will last in Malaysia's heat and humidity, before any furniture is chosen.</p>
<p>In Malaysia, interior design is a regulated profession. The title "Interior Designer" is protected by law, so it is worth checking who you hire. (In Malay, an interior designer is a <em>perekabentuk dalaman</em>; the professional body is the Institut Perekabentuk Dalaman Malaysia, or Malaysian Institute of Interior Design, MIID.)</p>

<h2>What does an interior designer do?</h2>
<p>For a home, the work usually covers:</p>
<ul>
  <li>an interior concept that fits the architecture and the way you live;</li>
  <li>space planning and the furniture layout;</li>
  <li>materials and colours, chosen for looks, upkeep and the climate;</li>
  <li>lighting, both everyday light and the mood of each room;</li>
  <li>built-in cabinets and storage;</li>
  <li>feature walls, ceilings and the finishing details;</li>
  <li>coordination with the building's structure and services, so the design can actually be built.</li>
</ul>

<h2>Who can call themselves an interior designer in Malaysia?</h2>
<p>Under Part VA of the Architects Act 1967 (Act 117), the Board of Architects Malaysia (Lembaga Arkitek Malaysia, LAM) keeps a Register of Interior Designers. A person who is not registered may not use the title "Interior Designer", advertise themselves as one, or recover fees in court for interior design services.</p>
<p>To register, a designer must pass the route the Board sets (as a Graduate Interior Designer with practical experience and the Board's examination), or be a corporate member of the Malaysian Institute of Interior Design (MIID) or hold a qualification the Board accepts as equivalent. A registered architect is also entitled by the Board to practise as an Interior Designer.</p>

<h2>How to check a designer's registration</h2>
<p>LAM lists registered individuals and consultancy practices on its website, so you can check a name before you sign anything: use LAM's <a href="https://classic.lam.gov.my/registration-check" target="_blank" rel="noopener noreferrer">registration check</a>.</p>
<p><strong>Tip:</strong> ask for the designer's LAM registration number and the name it is registered under, and make sure that is the person who will design your home.</p>

<h2>Interior designer, design-and-build company or renovation contractor?</h2>
<p>Homeowners in Malaysia usually hire for an interior in one of three ways:</p>
<ul>
  <li><strong>An interior designer (design only).</strong> You pay for the design and drawings, then appoint a contractor to build them. The designer can help you compare contractors' quotations and check the work on site against the drawings.</li>
  <li><strong>An interior design-and-build company.</strong> One company designs and builds under one contract. It is simpler to manage, but the design and the building prices come from the same company, so ask for a clear breakdown of what each part costs.</li>
  <li><strong>A renovation contractor working from your own ideas.</strong> This can suit simple work, such as replacing a kitchen or re-tiling, but nobody is designing the space as a whole or checking the work for you.</li>
</ul>
<p>Whichever way you choose, the company that carries out the works must be registered with the Construction Industry Development Board (CIDB). Under section 25 of the CIDB Act 1994 (Act 520), no one may carry out construction work, which the Act defines to include renovation and alteration of a building, or hold themselves out as a contractor, unless they are registered with CIDB. Under section 29, anyone convicted of breaking this rule can be fined between RM10,000 and RM100,000.</p>

<h2>How interior design fees are charged</h2>
<p>When an architectural practice provides interior design, the Architects (Scale of Minimum Fees) Rules 2010 treat it as a supplementary service, and the minimum fee is <strong>10% of the total cost of works</strong>. The fee, and what it includes, should be agreed in writing before the work starts. Our guide to <a href="/blog/architect-fees-malaysia">architect fees in Malaysia</a> explains how the minimum fee scale works.</p>

<h2>How an interior design project runs</h2>
<ol>
  <li><strong>Brief.</strong> You explain how you live, what is not working today, your must-haves and your budget range. Bring photos of spaces you like.</li>
  <li><strong>Site visit and measurements.</strong> The designer measures the space and notes the structure, windows, wiring and plumbing that the design must work with.</li>
  <li><strong>Concept.</strong> A first layout and a mood for the home: materials, colours and the overall look.</li>
  <li><strong>Design development.</strong> Detailed layouts, ceilings, lighting, built-ins and the selection of finishes.</li>
  <li><strong>Drawings for construction.</strong> The drawings and specifications that contractors price and build from.</li>
  <li><strong>Approvals where needed.</strong> Works that touch the structure, the facade or the building's services may need approval from your local council or building management. Ask your designer to confirm this for your project before work starts.</li>
  <li><strong>Construction and site checks.</strong> The designer checks the work against the drawings and answers contractors' questions.</li>
  <li><strong>Handover.</strong> A final inspection, a list of defects to fix, then the keys back to you.</li>
</ol>

<h2>Why plan the interior with the architecture</h2>
<p>Many problems in finished homes come from designing the inside after the building is fixed: a beam where the wardrobe should go, a socket behind the sofa, a window that floods the TV wall with glare. When the architect and interior designer plan together from the start, the layout, light, storage and structure fit from day one, and fewer changes are needed on site.</p>

<h2>Interior design in practice: examples from our projects</h2>
<p>Every interior starts from a different problem. These projects show how the steps above answer it in real homes and spaces.</p>
<h3>A terrace house: The Iconic Terrace, Johor Bahru</h3>
<p>The challenge was to lift a standard Malaysian terrace house into a distinctive home without making it harder to live in or to build. We designed the architecture, the facade and the interior together, with generous interior volumes and a refined material palette. See <a href="/project/iconic-terrace/">The Iconic Terrace</a>.</p>
<h3>A corner terrace: Sutera Terrace Corner, Johor Bahru</h3>
<p>A corner plot allows more windows, so the home uses expansive glazing, open-plan living areas and a carefully chosen interior palette. The design task was to keep all that glass and open space practical and comfortable in Malaysia's tropical climate. See <a href="/project/sutera-terrace/">Sutera Terrace Corner</a>.</p>
<h3>An interior-only home: The East Meets West, Johor Bahru</h3>
<p>Here we designed the full interior, specified the furniture, fittings and equipment, and designed the bespoke joinery. The brief was to combine Eastern restraint, layering and a connection to nature with the openness of contemporary Western interiors, without the result feeling eclectic. The answer was warm timber accents, neutral tones and curated furnishings. See <a href="/project/east-meets-west/">The East Meets West</a>.</p>
<h3>A café and bar: The Rabbit Hole KL</h3>
<p>Interior design is not only for homes. On Changkat Bukit Bintang in Kuala Lumpur, one venue had to work as a warm café by day and a lively bar by night. We took it from concept through design development. See <a href="/project/rabbit-hole-kl/">The Rabbit Hole KL</a>, and our <a href="/blog/shop-lot-renovation-malaysia">shop lot renovation guide</a> for the approvals a commercial fit-out needs.</p>

<h2>Interior design in Johor Bahru with HIDI Lau Architect</h2>
<p>HIDI Lau Architect is led by Ar. Hidi Lau Wei Lin, an Architect registered with the Board of Architects Malaysia, so the same studio can design both the building and its interior. Several of our Johor Bahru homes were designed that way, with the architecture and the interior planned together, including <a href="/project/courtyard-house/">The Courtyard House</a>, <a href="/project/eco-sanctuary/">Eco Sanctuary</a> and <a href="/project/indah-putra/">Indah Putra Bungalow</a>.</p>
<p>Our interior work follows the steps above. We start from the interior concept and the space plan, then choose materials and colours, plan the lighting, design the built-in cabinets, storage, feature walls and ceilings, select the finishes, and coordinate the interior with the building's structure. See our <a href="/services/interior-design/">interior design service in Johor Bahru</a> for how we work, and our <a href="/services/craftsmanship/">detail design and craftsmanship</a> page for how we carry the joinery, materials and finishes from the drawings to the finished home.</p>

<h2>Common questions</h2>
<h3>Can an architect do interior design?</h3>
<p>Yes. LAM's registration requirements state that an architect registered with the Board is entitled to practise or carry on business as an Interior Designer.</p>
<h3>Do I need council approval for interior works?</h3>
<p>It depends on the works. Works that touch the structure, the facade or the building's services may need approval from your local council or building management. Ask your designer to confirm what your project needs before work starts; our <a href="/blog/house-renovation-malaysia">house renovation guide</a> explains when a renovation permit is needed.</p>
<h3>Should the contractor be registered too?</h3>
<p>Yes. The company that carries out the works must be registered with CIDB, as explained above. Ask for its CIDB registration certificate.</p>

<h2>Questions to ask before you hire</h2>
<ul>
  <li>Are you registered with the Board of Architects Malaysia? Under what name?</li>
  <li>Which stages of the process above are included, and which are not?</li>
  <li>Is the fee a percentage of the cost of works or a fixed sum, and what does it cover?</li>
  <li>Who checks the work on site, and how often?</li>
  <li>Is the contractor registered with CIDB?</li>
  <li>Can I see completed homes similar in size and style to mine?</li>
</ul>

<h2>Sources</h2>
<ul>
  <li>Board of Architects Malaysia (LAM): <a href="https://classic.lam.gov.my/registration-requirement-interior-designers" target="_blank" rel="noopener noreferrer">Requirements for registration as Interior Designer</a>, with its link to the registration check.</li>
  <li>Laws of Malaysia: <a href="https://www.lam.gov.my/my-assets/docs/actRules/architects_act_1967_incorparating_amendments_up_to_february_2015.pdf_-_final.pdf" target="_blank" rel="noopener noreferrer">Architects Act 1967 (Act 117), Part VA, sections 27A to 27E</a> (incorporating amendments up to February 2015), published by LAM.</li>
  <li>Board of Architects Malaysia (LAM): <a href="https://www.lam.gov.my/my-assets/docs/actRules/LAM%20-%20Architects-Scale%20of%20Minimum%20Fees-Rule%202010.pdf" target="_blank" rel="noopener noreferrer">Architects (Scale of Minimum Fees) Rules 2010, P.U.(A) 53/2010</a>, paragraph 13(h) and rule 24(3).</li>
  <li>Laws of Malaysia: <a href="https://www.cidb.gov.my/wp-content/uploads/2022/12/Act-520-As-at-1-October-2015.pdf" target="_blank" rel="noopener noreferrer">Lembaga Pembangunan Industri Pembinaan Malaysia Act 1994 (Act 520)</a>, section 2 (definition of "construction works"), sections 25 and 29, as at 1 October 2015, published by CIDB.</li>
  <li>Construction Industry Development Board (CIDB): <a href="https://www.cidb.gov.my/eng/contractor-registration/" target="_blank" rel="noopener noreferrer">Contractor registration</a>.</li>
</ul>
<p><em>This guide is general information, not legal advice. What a specific project needs depends on its approvals and the local authority.</em></p>
`,
  },
  {
    id: "certificate-of-completion-and-compliance-malaysia",
    slug: "certificate-of-completion-and-compliance-malaysia",
    createdAt: "2026-10-19T12:30:00Z",
    updatedAt: "2026-11-14T23:36:00Z",
    author: "HIDI Lau Architect",
    tags: "Authority Submissions",
    image: courtyardHouse,
    title: "Certificate of Completion and Compliance (CCC) in Malaysia: What It Is and Who Issues It",
    seoTitle: "CCC Malaysia: Certificate of Completion and Compliance Guide",
    excerpt:
      "The CCC is the certificate that confirms a new building in Malaysia is complete, built to its approved plans and safe to occupy. It is issued by the project's Principal Submitting Person, usually the architect, not by the local council.",
    content: `
<h2>The short answer</h2>
<p>In construction and property in Malaysia, <strong>CCC</strong> stands for <strong>Certificate of Completion and Compliance</strong>. It is the document that confirms a building has been completed according to its approved building plans and the local authority's technical conditions, and that it is safe and fit to occupy. It is signed as <strong>Form F</strong>.</p>
<p>The CCC is <strong>not</strong> issued by the local council. It is issued by the project's <strong>Principal Submitting Person (PSP)</strong>: a professional architect, a professional engineer with a practising certificate, or a registered building draughtsman. The system has been in place since the 2007 amendments to the Uniform Building By-Laws, when it replaced the older Certificate of Fitness for Occupation (CF) issued by councils.</p>

<h2>Who can be the Principal Submitting Person?</h2>
<p>Only three kinds of registered professionals can act as the PSP:</p>
<ul>
  <li>A professional architect registered with the Board of Architects Malaysia (LAM).</li>
  <li>A professional engineer holding a practising certificate from the Board of Engineers Malaysia (BEM).</li>
  <li>A registered building draughtsman.</li>
</ul>
<p>Which of them may act depends on the type of building, under a joint memorandum of the Board of Architects and the Board of Engineers. Some project types can only be submitted by a professional architect; for residential and housing projects, the Ministry's guidance names the architect as the appropriate PSP. A registered building draughtsman may only submit plans for buildings of up to two storeys with a total built-up area of up to 300 square metres; see our guide on <a href="/blog/pelukis-pelan-vs-architect-malaysia">pelukis pelan or architect</a>.</p>

<h2>What does the PSP check before signing?</h2>
<p>Under section 70(21) of the Street, Drainage and Building Act 1974 (Act 133), the PSP issues the CCC after supervising the construction and making sure that:</p>
<ol>
  <li>the building was erected according to the approved plans;</li>
  <li>it was completed in line with all the technical conditions set by the local authority (conditions on health and safety and on the building's essential services); and</li>
  <li>it is safe and fit for occupation.</li>
</ol>

<h2>What does the local council do?</h2>
<p>Because the CCC is self-certified by the PSP, the council's role is to check and balance. It may inspect the building works at any stage. If it finds that the work does not follow the approved plans or the by-laws, it can order the PSP in writing to put it right and direct the PSP to <strong>withhold the CCC</strong> until the problem is fixed. If the problem is not fixed, the council may carry out the work itself, and the cost is borne by the building's owner.</p>

<h2>The 21 Form G stage certificates</h2>
<p>A CCC must be supported by <strong>21 stage certificates, Form G1 to G21</strong>, each signed by the professional responsible for that part of the work and by the contractor. They cover the building from the first earthworks to the final works, for example:</p>
<ul>
  <li>Form G1 earthworks, G2 setting out, G3 foundations and G4 structure;</li>
  <li>internal plumbing, sanitary and electrical works;</li>
  <li>passive and active fire protection, mechanical ventilation and lifts;</li>
  <li>the building works themselves, external water supply and sewerage.</li>
</ul>
<p>Eight of these forms need a letter or certificate from an outside agency:</p>
<ul>
  <li>Forms G8 and G9: a fire safety certificate from the Fire and Rescue Department (Bomba). Under by-law 25(15), residential buildings up to 18 metres high do not need this certificate.</li>
  <li>Form G11: a certificate of fitness from the Department of Occupational Safety and Health (DOSH).</li>
  <li>Form G13: confirmation from the water authority that the water supply is ready for connection.</li>
  <li>Forms G14 and G15: clearance from the sewerage agency.</li>
  <li>Form G16: confirmation from Tenaga Nasional Berhad (TNB) that the electricity supply is ready for connection.</li>
  <li>Form G17: confirmation from the local council or the Public Works Department (JKR). If it has not arrived within 14 days of the application, it is treated as given.</li>
</ul>
<p>Missing clearances are one of the most common reasons a CCC is delayed, so they should be planned from the start of the project, not at the end.</p>

<h2>Partial CCC for phased projects</h2>
<p>When a development is approved to be completed in phases, the PSP can issue a <strong>partial CCC (Form F1)</strong> for each finished phase. Once the whole project is complete, a full CCC (Form F) is issued for the entire development.</p>

<h2>Common questions</h2>
<h3>Can I move in before the CCC is issued?</h3>
<p>No. Under section 70(27) of Act 133, occupying a building, or letting someone else occupy it, without a CCC is an offence, with a fine of up to RM250,000, up to 10 years' jail, or both. The same penalty applies to anyone who issues a CCC without being the PSP, without the required forms, or against the council's direction to withhold it.</p>
<h3>Is the CCC the same as the old Certificate of Fitness (CF)?</h3>
<p>They do the same job, but the CF was issued by the council. Since the CCC system began in 2007, buildings get a CCC from the PSP instead. Projects that were already on the old CF system when the change came in could still be given a CF by the council.</p>
<h3>Does a renovation need a CCC?</h3>
<p>Only work that needs approved building plans, such as an extension or structural changes. For renovation work built under approved plans, the PSP supervises the work and issues the CCC at the end. See our guide to <a href="/blog/house-renovation-malaysia">house renovation approvals in Malaysia</a>.</p>

<h2>What this means if you are building your own home</h2>
<ul>
  <li>Appoint a registered architect early: the same person who submits your building plans normally becomes the PSP who certifies the finished house. Our guide to <a href="/blog/build-house-on-own-land-malaysia">building a house on your own land</a> walks through the approvals that come before it.</li>
  <li>Make sure every consultant and contractor knows which Form G they are responsible for, and keep their registrations and paperwork in order as work progresses.</li>
  <li>Ask your architect how the agency clearances (water, sewerage, electricity and the council or JKR) will be obtained and when.</li>
  <li>Build to the approved plans. Changes made on site without approval can stop the PSP from certifying compliance.</li>
</ul>

<h2>How we handle it at HIDI Lau Architect</h2>
<p>Our authority submissions work covers the preparation of submission drawings, coordination with the other consultants, building plan submission support, liaison with local authorities where required, compliance review based on the project's requirements, documentation for approval processes, and follow-up and revision support when needed.</p>

<h2>Sources</h2>
<ul>
  <li>Local Government Department, Ministry of Housing and Local Government (KPKT): <a href="https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq" target="_blank" rel="noopener noreferrer">Certificate of Completion and Compliance (CCC) FAQ</a>.</li>
  <li>Laws of Malaysia: <a href="https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf" target="_blank" rel="noopener noreferrer">Street, Drainage and Building Act 1974 (Act 133)</a>, section 70(20) to (27), Attorney General's Chambers.</li>
  <li>KPKT: <a href="https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf" target="_blank" rel="noopener noreferrer">Uniform Building By-Laws 1984</a> (with amendments up to 2021), by-law 25.</li>
  <li>Board of Engineers Malaysia: <a href="https://crr.kkr.gov.my/sites/default/files/2025-01/C%20007%20PEPC%20Endorsement%20on%20Certificate%20of%20Completion%20and%20Compliance%20(Revised).pdf" target="_blank" rel="noopener noreferrer">Circular No. 007, PEPC endorsements on the Certificate of Completion and Compliance (CCC) and Form Gs</a> (Rev. 1, 29 January 2018).</li>
</ul>
<p><em>This guide is general information, not legal advice. Requirements for a specific project depend on its approvals and the local authority.</em></p>
`,
  },
];

export const getLocalGuide = (slug?: string) =>
  slug ? LOCAL_GUIDES.find((g) => g.slug === slug || g.id === slug) : undefined;
