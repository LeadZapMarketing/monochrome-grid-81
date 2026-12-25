import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

// Personal Data Protection Act 2010 (PDPA) s.7 notice, in English and Bahasa Malaysia (s.7(3)).
// Keep it true to what the site does: the two enquiry forms (Apps Script + Google Sheet + email,
// plus the LeadZap backup copy in src/lib/lzEnquiry.ts), WhatsApp / call buttons, GA4 + GTM + Google Ads,
// and the LeadZap behaviour tracker in index.html.
// If a new tracking tool or form is added, add it here in BOTH languages.

type Section = { heading: string; body: (string | string[])[] };

const LAST_UPDATED = { en: "25 December 2026", ms: "25 Disember 2026" };

const ADDRESS = "1, Jalan Biru 2, Taman Pelangi, 80400 Johor Bahru, Johor, Malaysia";

const en: Section[] = [
  {
    heading: "1. Who we are",
    body: [
      `HIDI Lau Architect ("we", "us", "our"), ${ADDRESS}, collects and uses your personal data when you visit hidilauarchitect.com, send us a message through our contact form, or contact us by WhatsApp, phone or email.`,
      "We decide how your personal data is used under the Personal Data Protection Act 2010 (PDPA). This notice is given under section 7 of the PDPA, in English and Bahasa Malaysia.",
    ],
  },
  {
    heading: "2. Personal data we collect",
    body: [
      [
        "When you send our contact form: your name, contact number and email address, and the project type, property location and scope of work you choose.",
        "When you WhatsApp, call or email us: your phone number or email address, your name if you give it, and what you tell us about your project.",
        "When you use this website: the pages you view, the buttons you tap (including the WhatsApp and call buttons), your device and browser type, your approximate area and the website or Google ad you came from. This is collected by Google Analytics, Google Tag Manager and Google Ads conversion tracking, which use cookies (see section 8).",
        "We also measure how visitors use this site (pages, clicks, scrolling, and which form fields are used) without cookies and without recording what you type or your IP address. Our agency LeadZap does this for us.",
      ],
    ],
  },
  {
    heading: "3. Why we use it",
    body: [
      [
        "To reply to your enquiry and talk through your project with you.",
        "To prepare proposals and provide our architectural and interior design services.",
        "To keep records of our dealings with you.",
        "To understand how this website is used and how well our Google ads work, so we can improve them.",
        "To block spam and misuse of our forms.",
        "To meet our legal obligations.",
      ],
      "If we want to use your personal data for a purpose not listed here, we will ask you first.",
    ],
  },
  {
    heading: "4. Do you have to give it?",
    body: [
      "We need the details the contact form asks for to reply to your form enquiry; without them the form cannot be sent. Giving them is your choice: you can also WhatsApp, call or email us instead.",
    ],
  },
  {
    heading: "5. Who we share it with",
    body: [
      [
        "Our digital marketing agency, LeadZap, which runs this website for us, measures how it is used and keeps a backup copy of form enquiries so that none are lost.",
        "Google, which delivers our form enquiries (Google Apps Script, Google Sheets and email) and provides Google Analytics and Google Ads.",
        "WhatsApp (Meta), when you message us on WhatsApp.",
        "Our website hosting provider.",
        "Our professional advisers, and government authorities or courts where the law requires it.",
      ],
      "We do not sell your personal data.",
    ],
  },
  {
    heading: "6. Transfers outside Malaysia",
    body: [
      "Google and Meta may store or process personal data on their systems outside Malaysia. We only transfer personal data outside Malaysia as section 129 of the PDPA allows.",
    ],
  },
  {
    heading: "7. How long we keep it and how we protect it",
    body: [
      "We keep personal data only as long as we need it for the purposes in section 3, or longer where the law requires us to keep records, and then delete it. We take practical steps to protect it from loss, misuse and unauthorised access.",
      "When you send a form, your browser may keep a copy of it for a short time until it has been delivered; the copy is then removed.",
    ],
  },
  {
    heading: "8. Cookies",
    body: [
      "Google Analytics, Google Tag Manager and Google Ads use cookies to count visits and measure enquiries from our ads. You can block or delete cookies in your browser settings, use Google's Analytics opt-out browser add-on, and change your ad settings in your Google account.",
      "LeadZap's measurement uses no cookies. It keeps a random number in your browser until you close the tab, so that pages viewed in one visit are counted together. It does not run if your browser sends a \"Do Not Track\" or \"Global Privacy Control\" signal.",
    ],
  },
  {
    heading: "9. Your rights",
    body: [
      [
        "Ask whether we hold your personal data and get a copy of it.",
        "Ask us to correct personal data that is wrong, incomplete or out of date.",
        "Withdraw your consent, or ask us to limit how we use your personal data, by telling us in writing.",
        "Ask us to stop sending you marketing at any time.",
        "Complain to us, and to the Personal Data Protection Commissioner of Malaysia (www.pdp.gov.my).",
      ],
      "Contact us as shown in section 10. We may need to confirm who you are before we act on a request.",
    ],
  },
  {
    heading: "10. Contact us",
    body: [
      `For any question, request or complaint about your personal data: email hidilin@gmail.com, call or WhatsApp 016-744 2330, or write to HIDI Lau Architect, ${ADDRESS}.`,
    ],
  },
  {
    heading: "11. Changes and language",
    body: [
      'We may update this notice and will post the new version here with a new "last updated" date. This notice is issued in English and Bahasa Malaysia; if the two differ, the English version applies.',
    ],
  },
];

const ms: Section[] = [
  {
    heading: "1. Siapa kami",
    body: [
      `HIDI Lau Architect ("kami"), ${ADDRESS}, mengumpul dan menggunakan data peribadi anda apabila anda melawat hidilauarchitect.com, menghantar borang hubungan kami, atau menghubungi kami melalui WhatsApp, telefon atau e-mel.`,
      "Kami menentukan cara data peribadi anda digunakan di bawah Akta Perlindungan Data Peribadi 2010 (PDPA). Notis ini diberikan di bawah seksyen 7 PDPA, dalam bahasa Inggeris dan Bahasa Malaysia.",
    ],
  },
  {
    heading: "2. Data peribadi yang kami kumpul",
    body: [
      [
        "Apabila anda menghantar borang hubungan kami: nama, nombor telefon dan alamat e-mel anda, serta jenis projek, lokasi hartanah dan skop kerja yang anda pilih.",
        "Apabila anda menghubungi kami melalui WhatsApp, telefon atau e-mel: nombor telefon atau alamat e-mel anda, nama anda jika diberikan, dan maklumat projek yang anda kongsikan.",
        "Apabila anda menggunakan laman web ini: halaman yang anda lihat, butang yang anda tekan (termasuk butang WhatsApp dan panggilan), jenis peranti dan pelayar anda, kawasan anggaran anda dan laman web atau iklan Google yang membawa anda ke sini. Maklumat ini dikumpul oleh Google Analytics, Google Tag Manager dan penjejakan penukaran Google Ads, yang menggunakan kuki (lihat seksyen 8).",
        "Kami juga mengukur cara pelawat menggunakan laman ini (halaman, klik, tatalan dan ruangan borang yang digunakan) tanpa kuki dan tanpa merekod apa yang anda taip atau alamat IP anda. Agensi kami, LeadZap, melakukannya bagi pihak kami.",
      ],
    ],
  },
  {
    heading: "3. Tujuan kami menggunakannya",
    body: [
      [
        "Untuk membalas pertanyaan anda dan membincangkan projek anda.",
        "Untuk menyediakan cadangan dan memberikan perkhidmatan reka bentuk seni bina dan dalaman kami.",
        "Untuk menyimpan rekod urusan kami dengan anda.",
        "Untuk memahami cara laman web ini digunakan dan keberkesanan iklan Google kami, supaya kami dapat menambah baiknya.",
        "Untuk menyekat spam dan penyalahgunaan borang kami.",
        "Untuk mematuhi kewajipan undang-undang kami.",
      ],
      "Jika kami ingin menggunakan data peribadi anda bagi tujuan yang tidak disenaraikan di sini, kami akan meminta kebenaran anda terlebih dahulu.",
    ],
  },
  {
    heading: "4. Adakah anda wajib memberikannya?",
    body: [
      "Kami memerlukan butiran yang diminta dalam borang hubungan untuk membalas pertanyaan borang anda; tanpanya borang tidak dapat dihantar. Memberikannya adalah pilihan anda: anda juga boleh menghubungi kami melalui WhatsApp, telefon atau e-mel.",
    ],
  },
  {
    heading: "5. Dengan siapa kami berkongsi",
    body: [
      [
        "Agensi pemasaran digital kami, LeadZap, yang mengendalikan laman web ini bagi pihak kami, mengukur cara ia digunakan dan menyimpan salinan sandaran pertanyaan borang supaya tiada yang hilang.",
        "Google, yang menghantar pertanyaan borang kami (Google Apps Script, Google Sheets dan e-mel) serta menyediakan Google Analytics dan Google Ads.",
        "WhatsApp (Meta), apabila anda menghantar mesej kepada kami melalui WhatsApp.",
        "Penyedia pengehosan laman web kami.",
        "Penasihat profesional kami, dan pihak berkuasa kerajaan atau mahkamah jika dikehendaki oleh undang-undang.",
      ],
      "Kami tidak menjual data peribadi anda.",
    ],
  },
  {
    heading: "6. Pemindahan ke luar Malaysia",
    body: [
      "Google dan Meta mungkin menyimpan atau memproses data peribadi dalam sistem mereka di luar Malaysia. Kami hanya memindahkan data peribadi ke luar Malaysia sebagaimana dibenarkan oleh seksyen 129 PDPA.",
    ],
  },
  {
    heading: "7. Tempoh simpanan dan perlindungan",
    body: [
      "Kami menyimpan data peribadi hanya selama yang diperlukan bagi tujuan dalam seksyen 3, atau lebih lama jika undang-undang menghendaki kami menyimpan rekod, dan kemudian memadamkannya. Kami mengambil langkah praktikal untuk melindunginya daripada kehilangan, penyalahgunaan dan akses tanpa kebenaran.",
      "Apabila anda menghantar borang, pelayar anda mungkin menyimpan salinannya untuk seketika sehingga borang itu berjaya dihantar; salinan itu kemudian dibuang.",
    ],
  },
  {
    heading: "8. Kuki",
    body: [
      "Google Analytics, Google Tag Manager dan Google Ads menggunakan kuki untuk mengira lawatan dan mengukur pertanyaan daripada iklan kami. Anda boleh menyekat atau memadam kuki dalam tetapan pelayar anda, menggunakan alat tambah pelayar Google untuk menolak Google Analytics, dan menukar tetapan iklan dalam akaun Google anda.",
      "Pengukuran oleh LeadZap tidak menggunakan kuki. Ia menyimpan satu nombor rawak dalam pelayar anda sehingga anda menutup tab, supaya halaman yang dilihat dalam satu lawatan dikira bersama. Ia tidak berjalan jika pelayar anda menghantar isyarat \"Do Not Track\" atau \"Global Privacy Control\".",
    ],
  },
  {
    heading: "9. Hak anda",
    body: [
      [
        "Bertanya sama ada kami menyimpan data peribadi anda dan mendapatkan salinannya.",
        "Meminta kami membetulkan data peribadi yang salah, tidak lengkap atau tidak terkini.",
        "Menarik balik persetujuan anda, atau meminta kami mengehadkan penggunaan data peribadi anda, dengan memaklumkan kami secara bertulis.",
        "Meminta kami berhenti menghantar bahan pemasaran pada bila-bila masa.",
        "Membuat aduan kepada kami, dan kepada Pesuruhjaya Perlindungan Data Peribadi Malaysia (www.pdp.gov.my).",
      ],
      "Hubungi kami seperti dalam seksyen 10. Kami mungkin perlu mengesahkan identiti anda sebelum bertindak atas permintaan anda.",
    ],
  },
  {
    heading: "10. Hubungi kami",
    body: [
      `Untuk sebarang pertanyaan, permintaan atau aduan tentang data peribadi anda: e-mel hidilin@gmail.com, telefon atau WhatsApp 016-744 2330, atau tulis kepada HIDI Lau Architect, ${ADDRESS}.`,
    ],
  },
  {
    heading: "11. Perubahan dan bahasa",
    body: [
      'Kami mungkin mengemas kini notis ini dan akan menyiarkan versi baharu di sini dengan tarikh "kemas kini terakhir" yang baharu. Notis ini dikeluarkan dalam bahasa Inggeris dan Bahasa Malaysia; jika terdapat perbezaan, versi bahasa Inggeris terpakai.',
    ],
  },
];

const Sections = ({ sections, level = "h2" }: { sections: Section[]; level?: "h2" | "h3" }) => {
  const H = level;
  return (
  <div className="space-y-10">
    {sections.map((s) => (
      <section key={s.heading}>
        <H className="text-base md:text-lg font-light tracking-wide mb-4">{s.heading}</H>
        <div className="space-y-4 text-sm leading-7 text-muted-foreground">
          {s.body.map((part, i) =>
            Array.isArray(part) ? (
              <ul key={i} className="list-disc pl-5 space-y-2">
                {part.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{part}</p>
            ),
          )}
        </div>
      </section>
    ))}
  </div>
  );
};

const PrivacyNotice = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEO
      title="Privacy Notice | HIDI Lau Architect"
      description="How HIDI Lau Architect collects, uses and protects your personal data under the Personal Data Protection Act 2010, in English and Bahasa Malaysia."
      path="/privacy-notice/"
      breadcrumbs={[{ name: "Privacy Notice", path: "/privacy-notice/" }]}
    />
    <Header />
    <main className="pt-16 md:pt-24 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-px bg-foreground" />
          <span className="text-[10px] tracking-[0.3em] uppercase">Personal Data Protection Act 2010</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-light tracking-wide mb-4">Privacy Notice</h1>
        <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3">
          Last updated {LAST_UPDATED.en}
        </p>
        <p className="text-sm text-muted-foreground mb-14">
          <a href="#notis-privasi" className="underline underline-offset-4 hover:text-foreground">
            Baca dalam Bahasa Malaysia
          </a>
        </p>

        <Sections sections={en} />

        <div className="my-20 border-t border-border" />

        <div id="notis-privasi" lang="ms" className="scroll-mt-8">
          <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">Notis Privasi</h2>
          <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-14">
            Kemas kini terakhir {LAST_UPDATED.ms}
          </p>
          <Sections sections={ms} level="h3" />
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default PrivacyNotice;
