import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactSection from "@/components/ContactSection";
import heroImg from "@/Archive/Projects/courtyard-house_01.jpg";
import { heroImageProps } from "@/lib/heroImage";
import { projects } from "@/data/projects";
import { BUSINESS_INFO } from "@/lib/schema";
import { WHATSAPP_LINK, trackWhatsAppClick } from "@/lib/whatsapp";

// Bahasa Malaysia page for "arkitek" searches (December plan r9, catch-up push).
// Every fact here is listed with its source in docs/fact-checks/arkitek-johor-bahru.md.

const PATH = "/arkitek-johor-bahru/";

// The firm's own architectural design process (same 8 steps as /services/architectural-design/).
const processItems = [
  "Analisis tapak dan kebolehlaksanaan reka bentuk",
  "Perancangan ruang dan susun atur",
  "Hala tuju konsep reka bentuk",
  "Pelan lantai dan pandangan sisi (elevation)",
  "Penambahbaikan reka bentuk berdasarkan maklum balas anda",
  "Pemilihan bahan dan fasad",
  "Perancangan fungsi untuk kegunaan harian",
  "Penyelarasan antara reka bentuk, struktur dan keperluan pihak berkuasa",
];

// Johor Bahru projects from src/data/projects.ts, described in Malay from their own descriptions.
const jbProjects: { id: string; text: string }[] = [
  {
    id: "courtyard-house",
    text: "Rumah kontemporari yang dirancang di sekeliling halaman tengah, supaya cahaya semula jadi dan pengudaraan silang sampai jauh ke dalam ruang kediaman.",
  },
  {
    id: "iconic-terrace",
    text: "Rumah teres yang diberi identiti baharu melalui reka bentuk fasad yang berani dan ruang dalaman yang lebih lapang.",
  },
  {
    id: "sutera-terrace",
    text: "Rumah teres lot tepi dengan kaca yang luas dan ruang tamu terbuka, memanfaatkan kedudukan lotnya sepenuhnya.",
  },
  {
    id: "indah-putra",
    text: "Banglo dengan garisan yang bersih dan perkadaran yang teliti, ruang dalaman yang terang dan terus bersambung ke kawasan luar.",
  },
  {
    id: "horizon-hills",
    text: "Kediaman premium di kawasan berpagar Horizon Hills, dengan ruang hidup yang luas dan hubungan rapat dengan kehijauan di luar.",
  },
  {
    id: "eco-sanctuary",
    text: "Kediaman yang menyatu dengan landskap tropika, dengan unjuran bumbung yang dalam dan landskap berlapis.",
  },
];

const services = [
  { num: "01", title: "Reka Bentuk Seni Bina", href: "/services/architectural-design/" },
  { num: "02", title: "Reka Bentuk Dalaman", href: "/services/interior-design/" },
  { num: "03", title: "Penyerahan Pelan kepada Pihak Berkuasa", href: "/services/authority-submissions/" },
  { num: "04", title: "Ketukangan", href: "/services/craftsmanship/" },
];

// Shown on the page and repeated word for word in the FAQPage structured data.
const faqs: { question: string; answer: string }[] = [
  {
    question: "Bagaimana saya menyemak sama ada arkitek itu berdaftar?",
    answer:
      "Hanya arkitek yang berdaftar dengan Lembaga Arkitek Malaysia (LAM) boleh menggunakan gelaran \"Ar.\" di hadapan nama mereka. Anda boleh menyemak nama individu dan firma melalui semakan pendaftaran di laman web LAM.",
  },
  {
    question: "Berapakah yuran arkitek?",
    answer:
      "Yuran minimum arkitek ditetapkan oleh Architects (Scale of Minimum Fees) Rules 2010 dan dikira sebagai peratusan daripada kos kerja. Arkitek perlu mendapatkan persetujuan bertulis anda terhadap yuran itu. Panduan Yuran Arkitek di Malaysia kami menerangkan cara skala tersebut dikira.",
  },
  {
    question: "Perlukah saya arkitek atau pelukis pelan?",
    answer:
      "Pelukis pelan bangunan berdaftar hanya boleh mengemukakan pelan bagi bangunan yang tidak melebihi dua tingkat, dengan jumlah keluasan lantai binaan tidak lebih 300 meter persegi. Bangunan yang melebihi had itu memerlukan arkitek atau jurutera profesional.",
  },
  {
    question: "Adakah anda menguruskan penyerahan pelan kepada majlis?",
    answer:
      "Ya. Perkhidmatan penyerahan pelan kami merangkumi penyediaan lukisan penyerahan, penyelarasan dengan perunding yang berkaitan, sokongan penyerahan pelan bangunan, urusan dengan pihak berkuasa tempatan apabila perlu, serta susulan dan pindaan apabila diperlukan.",
  },
  {
    question: "Adakah anda mengambil projek di luar Johor Bahru?",
    answer:
      "Studio kami terletak di Taman Pelangi, Johor Bahru. Kami juga mempunyai projek di Kluang dan Kuala Lumpur, dan pengasas kami terlibat dalam The Ritz-Carlton Langkawi. Beritahu kami lokasi tapak anda semasa menghubungi kami.",
  },
];

const getSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BUSINESS_INFO.url}arkitek-johor-bahru/`,
      url: `${BUSINESS_INFO.url}arkitek-johor-bahru/`,
      name: "Arkitek di Johor Bahru",
      inLanguage: "ms",
      about: { "@id": `${BUSINESS_INFO.url}arkitek-johor-bahru/#service` },
      publisher: { "@id": `${BUSINESS_INFO.url}#organization` },
    },
    {
      "@type": "Service",
      "@id": `${BUSINESS_INFO.url}arkitek-johor-bahru/#service`,
      name: "Perkhidmatan arkitek di Johor Bahru",
      serviceType: "Perkhidmatan arkitek",
      provider: { "@id": `${BUSINESS_INFO.url}#organization` },
      areaServed: [
        { "@type": "City", name: "Johor Bahru" },
        { "@type": "State", name: "Johor" },
      ],
      availableLanguage: ["ms", "en"],
    },
    {
      "@type": "FAQPage",
      "@id": `${BUSINESS_INFO.url}arkitek-johor-bahru/#faq`,
      inLanguage: "ms",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
});

const body = "text-[11px] md:text-[12px] lg:text-[13px] font-futura font-light tracking-[0.06em] md:tracking-[0.08em] leading-[1.85] md:leading-[1.9] text-muted-foreground";
const label = "text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.45em] font-fiona uppercase text-muted-foreground/50 font-light";
const h2 = "text-[26px] md:text-[34px] font-fiona font-light leading-[1.2] tracking-[-0.01em] text-foreground";
const link = "underline underline-offset-4 hover:text-foreground";

const ArkitekJohorBahru = () => {
  const shown = jbProjects
    .map((p) => ({ ...p, project: projects.find((x) => x.id === p.id) }))
    .filter((p) => p.project);

  return (
    <div className="min-h-screen bg-background flex flex-col" lang="ms">
      <SEO
        title="Arkitek Johor Bahru | Arkitek Berdaftar LAM – Hidi Lau Architect"
        description="Firma arkitek di Johor Bahru, dipimpin Ar. Hidi Lau Wei Lin, arkitek berdaftar LAM dan ahli korporat PAM. Reka bentuk rumah, ubah suai, reka bentuk dalaman dan penyerahan pelan."
        path={PATH}
        lang="ms"
        breadcrumbs={[{ name: "Arkitek Johor Bahru", path: PATH }]}
        schema={getSchema()}
      />
      <Header />

      <main className="flex-1">

        {/* ── Breadcrumb / back nav ───────────────────────────────── */}
        <div className="flex items-center justify-between px-6 md:px-10 py-4 md:py-5 border-b border-border">
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ArrowLeft size={11} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span className="text-[9px] md:text-[10px] tracking-[0.35em] font-fiona uppercase font-light">
              Perkhidmatan
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-4 md:w-5 h-px bg-foreground/30" />
            <span className="text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.45em] font-fiona uppercase text-muted-foreground font-light">
              Arkitek — Johor Bahru
            </span>
            <div className="w-4 md:w-5 h-px bg-foreground/30" />
          </div>
        </div>

        {/* ── Hero ───────────────────────────────────────────────── */}
        <div className="relative w-full overflow-hidden" style={{ height: "clamp(320px, 46vw, 580px)" }}>
          <img
            src={heroImg}
            {...heroImageProps(heroImg, 1600, 900)}
            alt="The Courtyard House, rumah di Johor Bahru yang direka oleh Hidi Lau Architect"
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.52)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 52%)" }}
          />
          <div className="absolute bottom-0 left-0 px-6 md:px-10 pb-8 md:pb-12">
            <p className="text-[9px] md:text-[10px] tracking-[0.35em] font-fiona uppercase text-white/40 mb-2 md:mb-3 font-light">
              Arkitek berdaftar LAM
            </p>
            <h1
              className="text-white font-fiona font-light leading-[1.1] mb-3 md:mb-5"
              style={{ fontSize: "clamp(38px, 6vw, 72px)", letterSpacing: "-0.01em" }}
            >
              Arkitek di
              <br />
              <em>Johor Bahru</em>
            </h1>
            <p
              className="text-white/60 font-fiona font-light leading-relaxed"
              style={{ fontSize: "clamp(10px, 1.1vw, 13px)", letterSpacing: "0.1em", maxWidth: "clamp(280px, 38vw, 500px)" }}
            >
              Reka bentuk rumah, ubah suai dan ruang komersial oleh arkitek yang
              berdaftar dengan Lembaga Arkitek Malaysia.
            </p>
          </div>
        </div>

        {/* ── Intro + process ────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border">
          <div className="px-6 md:px-10 py-10 md:py-16 border-b md:border-b-0 md:border-r border-border flex flex-col gap-5 md:gap-8">
            <p className="text-[14px] md:text-[17px] lg:text-[19px] font-futura font-light leading-[1.85] md:leading-[1.9] text-foreground/80">
              Hidi Lau Architect ialah firma seni bina di Johor Bahru yang mereka
              bentuk rumah kontemporari dan ruang yang selesa untuk iklim tropika.
              Firma ini diasaskan dan dipimpin oleh Ar. Hidi Lau Wei Lin, arkitek
              yang berdaftar dengan Lembaga Arkitek Malaysia (LAM) dan ahli korporat
              Pertubuhan Akitek Malaysia (PAM).
            </p>
            <p className={body}>
              Kami mereka bentuk rumah teres, rumah teres lot tepi, banglo dan
              kerja ubah suai, di samping reka bentuk dalaman dan ruang komersial.
              Setiap projek bermula dengan memahami tapak, persekitaran, cara anda
              dan keluarga hidup setiap hari, aliran ruang, cahaya semula jadi dan
              pengudaraan. Hanya selepas itu hala tuju reka bentuk ditetapkan.
            </p>
            <p className={body}>
              Kami tidak percaya kepada satu reka bentuk untuk semua. Rumah yang
              baik bukan sekadar cantik dipandang; ia perlu terasa selesa, mudah
              digunakan dan terus berfungsi dengan baik untuk tahun-tahun akan
              datang.
            </p>
          </div>

          <div className="px-6 md:px-10 py-10 md:py-16 flex flex-col">
            <h2 className={`${label} mb-6 md:mb-8`}>Proses reka bentuk kami</h2>
            <ul className="flex flex-col">
              {processItems.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 md:gap-4 py-3.5 md:py-4 border-b border-border last:border-b-0 group"
                >
                  <span className="text-[8px] md:text-[9px] tracking-[0.2em] font-fiona text-muted-foreground/30 font-light tabular-nums mt-0.5 flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-3 h-px bg-foreground/30 mt-[9px] flex-shrink-0 transition-all duration-500 group-hover:w-5 group-hover:bg-foreground/60" />
                  <span className="text-[10px] md:text-[11px] lg:text-[12px] font-fiona font-light tracking-[0.08em] md:tracking-[0.1em] leading-[1.7] text-foreground/70 group-hover:text-foreground transition-colors duration-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── About the architect + what an architect does ───────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border">
          <div className="px-6 md:px-10 py-10 md:py-16 border-b md:border-b-0 md:border-r border-border flex flex-col gap-5">
            <p className={label}>Arkitek kami</p>
            <h2 className={h2}>
              Tentang Ar. Hidi
              <br />
              <em className="italic">Lau Wei Lin</em>
            </h2>
            <p className={body}>
              Ar. Hidi Lau Wei Lin memperoleh Master of Architecture dari
              University of Melbourne pada 2014 dan Bachelor of Environments dari
              University of Western Australia pada 2011. Sebelum membuka amalannya
              sendiri, beliau bekerja lebih 10 tahun di pejabat seni bina yang
              mantap di Melbourne dan Johor Bahru, mengendalikan resort dan hotel
              antarabangsa, projek kediaman dan reka bentuk dalaman.
            </p>
            <p className={body}>
              Beliau terlibat secara mendalam dalam The Ritz-Carlton Langkawi.
              Langkawi Kitchen di resort itu memenangi Anugerah Perak PAM 2019
              (PAM Silver Award) bagi kategori Komersial Bertingkat Rendah, dan
              projek yang beliau sertai pernah disiarkan dalam penerbitan seperti
              Architecture Malaysia (AM), terbitan PAM.{" "}
              <Link to="/about/" className={link}>Baca lanjut tentang kami</Link>{" "}
              (dalam bahasa Inggeris).
            </p>
          </div>

          <div className="px-6 md:px-10 py-10 md:py-16 flex flex-col gap-5">
            <p className={label}>Peranan arkitek</p>
            <h2 className={h2}>
              Apa yang arkitek
              <br />
              <em className="italic">lakukan untuk rumah anda</em>
            </h2>
            <p className={body}>
              Di Malaysia, hanya orang yang berdaftar dengan LAM boleh menggelar
              dirinya arkitek dan meletakkan "Ar." di hadapan namanya (Akta Arkitek
              1967, seksyen 7). Gelaran itu dilindungi undang-undang, jadi anda
              boleh menyemaknya sendiri dalam senarai pendaftaran LAM.
            </p>
            <p className={body}>
              Untuk membina atau mengubah suai rumah, pelan bangunan mesti
              dikemukakan kepada majlis tempatan oleh orang yang layak: arkitek,
              jurutera profesional atau pelukis pelan bangunan berdaftar (Akta
              Jalan, Parit dan Bangunan 1974, seksyen 70; Undang-Undang Kecil
              Bangunan Seragam 1984, undang-undang kecil 3(2)). KPKT menyebut
              arkitek sebagai orang utama yang mengemukakan (PSP) yang sesuai untuk
              projek kediaman.
            </p>
            <p className={body}>
              Tugas arkitek tidak berhenti selepas pelan diluluskan. Sebagai PSP,
              arkitek mengawasi pembinaan supaya bangunan mengikut pelan yang
              diluluskan dan syarat teknikal majlis, kemudian mengeluarkan{" "}
              <Link to="/blog/certificate-of-completion-and-compliance-malaysia" className={link}>
                Perakuan Siap dan Pematuhan (CCC)
              </Link>{" "}
              apabila bangunan selamat dan layak diduduki. CCC dikeluarkan oleh
              PSP, bukan oleh majlis.
            </p>
            <p className={body}>
              Pelukis pelan bangunan berdaftar pula hanya boleh mengemukakan pelan
              bagi bangunan tidak melebihi dua tingkat dengan jumlah keluasan
              lantai binaan tidak lebih 300 meter persegi (Akta Arkitek 1967,
              seksyen 24(5)). Perbezaannya diterangkan dalam panduan{" "}
              <Link to="/blog/pelukis-pelan-vs-architect-malaysia" className={link}>
                pelukis pelan atau arkitek
              </Link>{" "}
              (dalam bahasa Inggeris).
            </p>
          </div>
        </div>

        {/* ── Johor Bahru projects ───────────────────────────────── */}
        <div className="border-b border-border">
          <div className="px-6 md:px-10 py-8 md:py-10 border-b border-border flex flex-col gap-3">
            <p className={label}>Projek kami</p>
            <h2 className={h2}>
              Rumah yang kami reka
              <br />
              <em className="italic">di Johor Bahru</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {shown.map(({ id, text, project }) => (
              <Link
                key={id}
                to={`/project/${id}/`}
                className="group flex flex-col border-b border-border md:border-r md:[&:nth-child(3n)]:border-r-0 hover:bg-muted/10 transition-colors duration-200"
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={project!.cover}
                    alt={`${project!.title}, Johor Bahru`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                  />
                </div>
                <div className="px-6 md:px-8 py-5 md:py-6 flex flex-col gap-2">
                  <h3 className="text-[10px] md:text-[11px] tracking-[0.28em] font-fiona uppercase text-foreground font-normal flex items-center justify-between gap-3">
                    {project!.title}
                    <ArrowUpRight size={11} className="text-muted-foreground/40 flex-shrink-0 transition-all duration-300 group-hover:text-foreground" />
                  </h3>
                  <p className={body}>{text}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className={`${body} px-6 md:px-10 py-6 md:py-8`}>
            Di luar Johor Bahru, kami mereka bentuk{" "}
            <Link to="/project/kluang-resort-farmhouse/" className={link}>Kluang Resort Farmhouse</Link>{" "}
            di Kluang dan reka bentuk dalaman{" "}
            <Link to="/project/rabbit-hole-kl/" className={link}>The Rabbit Hole KL</Link>{" "}
            di Kuala Lumpur. Pengasas kami juga terlibat secara mendalam dalam The
            Ritz-Carlton Langkawi.
          </p>
        </div>

        {/* ── Services ───────────────────────────────────────────── */}
        <div className="border-b border-border">
          <div className="px-6 md:px-10 py-6 md:py-8 border-b border-border">
            <h2 className={label}>Perkhidmatan kami (halaman dalam bahasa Inggeris)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.href}
                to={s.href}
                className="group flex items-center justify-between px-6 md:px-8 py-6 md:py-7 border-b md:border-b-0 border-r border-border last:border-r-0 hover:bg-muted/10 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-[8px] md:text-[9px] tracking-[0.25em] font-fiona text-muted-foreground/35 font-light">{s.num}</span>
                  <div className="w-3 h-px bg-foreground/40 transition-all duration-300 group-hover:w-5" />
                  <span className="text-[9px] md:text-[10px] tracking-[0.22em] font-fiona uppercase text-foreground font-normal">{s.title}</span>
                </div>
                <ArrowUpRight size={11} className="text-muted-foreground/40 transition-all duration-300 group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </div>

        {/* ── FAQ ────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border">
          <div className="px-6 md:px-10 py-10 md:py-12 border-b md:border-b-0 md:border-r border-border flex flex-col justify-center gap-3">
            <p className={label}>Soalan lazim</p>
            <h2 className={h2}>
              Soalan tentang
              <br />
              <em className="italic">arkitek</em>
            </h2>
          </div>
          <div className="px-6 md:px-10 py-10 md:py-12 flex flex-col justify-center gap-7">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-[11px] md:text-[12px] font-fiona tracking-[0.18em] uppercase text-foreground font-normal mb-2.5">
                  {faq.question}
                </h3>
                <p className={body}>{faq.answer}</p>
              </div>
            ))}
            <p className={body}>
              Baca{" "}
              <Link to="/blog/yuran-arkitek-malaysia" className={link}>
                Yuran Arkitek di Malaysia
              </Link>{" "}
              untuk cara skala yuran minimum LAM dikira.
            </p>
          </div>
        </div>

        {/* ── WhatsApp ───────────────────────────────────────────── */}
        <div className="px-6 md:px-10 py-12 md:py-16 border-b border-border flex flex-col items-start gap-5">
          <h2 className={h2}>
            Bincang projek anda
            <br />
            <em className="italic">dengan arkitek kami</em>
          </h2>
          <p className={`${body} max-w-[640px]`}>
            Hantar mesej WhatsApp kepada kami dengan lokasi tapak, jenis bangunan
            dan apa yang anda rancang, sama ada rumah baharu, ubah suai atau
            reka bentuk dalaman. Studio kami: 1, Jalan Biru 2, Taman Pelangi,
            80400 Johor Bahru, Johor.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("arkitek_jb_page")}
            className="inline-flex items-center gap-3 border border-foreground px-6 py-3 text-[10px] md:text-[11px] tracking-[0.3em] font-fiona uppercase text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            WhatsApp kami
            <ArrowUpRight size={12} />
          </a>
        </div>

      </main>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default ArkitekJohorBahru;
