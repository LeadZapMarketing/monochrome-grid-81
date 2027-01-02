import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { supabase } from "@/lib/supabase";
import { BlogPost, getPostDate, getPostModified } from "@/types/blog";
import { getBlogPostingSchema } from "@/lib/schema";
import { getLocalGuide } from "@/data/guides";
import { trackWhatsAppClick, WHATSAPP_LINK } from "@/lib/whatsapp";

// The article body styles, shared by both halves of a guide split around the WhatsApp prompt.
const PROSE_CLASS = `prose prose-sm max-w-none
                prose-headings:font-light prose-headings:tracking-[0.15em] prose-headings:uppercase prose-headings:text-foreground
                prose-h2:text-base prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-sm prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-8 prose-p:font-light prose-p:text-xs
                prose-strong:text-foreground prose-strong:font-medium
                prose-ul:text-muted-foreground prose-ul:text-xs prose-ul:leading-8
                prose-ol:text-muted-foreground prose-ol:text-xs prose-ol:leading-8
                prose-li:marker:text-muted-foreground
                prose-img:w-full prose-img:my-8
                prose-a:text-foreground prose-a:underline-offset-4
                prose-blockquote:border-l-foreground prose-blockquote:text-muted-foreground prose-blockquote:font-light prose-blockquote:italic`;

// Splits article HTML just before its nth <h2>; returns one part when there are fewer sections.
const splitBeforeSection = (html: string, n: number): string[] => {
  let idx = -1;
  for (let i = 0; i < n; i++) {
    idx = html.indexOf("<h2", idx + 1);
    if (idx === -1) return [html];
  }
  return [html.slice(0, idx), html.slice(idx)];
};

// A closing paragraph per post that links readers on to the page that answers their next question.
type NextStepLink = { to: string; label: string };
type NextStep = { lead: string; links: NextStepLink[] };

const NEXT_STEPS: Record<string, NextStep> = {
  "rumah-teres-2-tingkat-malaysia": {
    lead: "Mahu rumah teres yang lebih terang, sejuk dan sesuai dengan keluarga anda, direka oleh arkitek berdaftar? Lihat",
    links: [
      { to: "/services/architectural-design/", label: "perkhidmatan reka bentuk seni bina kami" },
      { to: "/contact/", label: "ceritakan tentang rumah teres anda" },
    ],
  },
  "semi-d-house-malaysia": {
    lead: "Planning to rebuild, extend or renovate a semi-D, with the open side, the shared wall and the approvals worked out together? See our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "tell us about your semi-D" },
    ],
  },
  "pelan-rumah-malaysia": {
    lead: "Mahu pelan rumah yang direka untuk lot dan keluarga anda oleh arkitek berdaftar? Lihat",
    links: [
      { to: "/services/architectural-design/", label: "perkhidmatan reka bentuk seni bina kami" },
      { to: "/contact/", label: "ceritakan rumah yang anda bayangkan kepada kami" },
    ],
  },
  "renovate-rumah-malaysia": {
    lead: "Mahu menyambung rumah atau mengubah strukturnya, dengan pelan dan penyerahan diuruskan oleh arkitek berdaftar? Lihat",
    links: [
      { to: "/services/authority-submissions/", label: "perkhidmatan penyerahan pelan kepada pihak berkuasa kami" },
      { to: "/contact/", label: "ceritakan rancangan ubah suai anda kepada kami" },
    ],
  },
  "zhuangxiu-malaysia": {
    lead: "打算扩建或做结构装修，想由注册建筑师处理图则和呈交？请看我们的",
    links: [
      { to: "/services/authority-submissions/", label: "图则呈交服务（英文）" },
      { to: "/contact/", label: "告诉我们您的装修计划" },
    ],
  },
  "bina-rumah-atas-tanah-sendiri": {
    lead: "Mahu membina di atas tanah sendiri dengan lukisan, penyerahan pelan dan kelulusan diuruskan oleh arkitek berdaftar? Lihat",
    links: [
      { to: "/services/authority-submissions/", label: "perkhidmatan penyerahan pelan kepada pihak berkuasa kami" },
      { to: "/contact/", label: "ceritakan tentang tanah anda kepada kami" },
    ],
  },
  "yuran-arkitek-malaysia": {
    lead: "Mahu arkitek berdaftar membawa rumah anda dari taklimat hingga CCC, dengan fi dan peringkat bayaran dipersetujui secara bertulis dahulu? Lihat",
    links: [
      { to: "/services/architectural-design/", label: "perkhidmatan reka bentuk seni bina kami" },
      { to: "/contact/", label: "ceritakan projek anda kepada kami" },
    ],
  },
  "fire-certificate-malaysia": {
    lead: "Planning a hotel, shop, office or other building with Bomba requirements and want the fire design and the submissions handled with the architecture? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "tell us about your building" },
    ],
  },
  "hiring-an-architect-in-johor-bahru": {
    lead: "Planning a home or renovation in Johor Bahru? See how we take a project from brief to approval in our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "talk to an architect in Johor Bahru" },
    ],
  },
  "architecture-in-johor-bahru": {
    lead: "Want a tropical home that stays cool without relying on air-conditioning? Read about our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "arrange a consultation for your site" },
    ],
  },
  "architecture-and-interior-design-planning": {
    lead: "We plan the building and its interiors as one project. Learn more about our",
    links: [
      { to: "/services/interior-design/", label: "interior design service" },
      { to: "/contact/", label: "discuss your project with us" },
    ],
  },
  "design-and-build-your-dream-house": {
    lead: "Ready to move from concept to completion? Explore our",
    links: [
      { to: "/services/", label: "architecture and interior design services" },
      { to: "/contact/", label: "start your project with an enquiry" },
    ],
  },
  "certificate-of-completion-and-compliance-malaysia": {
    lead: "Building your own home and want the plans, approvals and CCC handled by a registered architect? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "ask us about your project" },
    ],
  },
  "what-does-an-architect-do-malaysia": {
    lead: "Planning a new home or a major renovation and want a registered architect to take it from brief to CCC? See our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "talk to us about your project" },
    ],
  },
  "architect-fees-malaysia": {
    lead: "Want a registered architect to take your home from brief to CCC, with the fee and the stages agreed in writing first? See our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "tell us about your project" },
    ],
  },
  "double-storey-terrace-house-malaysia": {
    lead: "Planning to rebuild or renovate a terrace house and want the light, the air and the approvals worked out together? See our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "tell us about your terrace house" },
    ],
  },
  "bungalow-house-design-malaysia": {
    lead: "Planning a bungalow and want the layout, the rules and the approvals worked out together? See our",
    links: [
      { to: "/services/architectural-design/", label: "architectural design service" },
      { to: "/contact/", label: "tell us about your lot" },
    ],
  },
  "pelukis-pelan-vs-architect-malaysia": {
    lead: "Want your house plans prepared and submitted by a registered architect, whatever the size? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "tell us about your project" },
    ],
  },
  "shop-lot-renovation-malaysia": {
    lead: "Planning a shop lot, office or F&B fit-out and want the design, the council submission and the fire requirements handled together? See our",
    links: [
      { to: "/services/interior-design/", label: "interior design service" },
      { to: "/contact/", label: "tell us about your premises" },
    ],
  },
  "house-extension-malaysia": {
    lead: "Planning an extension to your terrace or semi-D and want the design, the drawings and the council submission handled by a registered architect? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "tell us about your extension" },
    ],
  },
  "house-renovation-malaysia": {
    lead: "Planning an extension or a structural renovation and want the drawings and council submissions handled by a registered architect? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "tell us about your renovation" },
    ],
  },
  "build-house-on-own-land-malaysia": {
    lead: "Building on your own land and want the drawings, submissions and approvals handled by a registered architect? See our",
    links: [
      { to: "/services/authority-submissions/", label: "authority submissions service" },
      { to: "/contact/", label: "tell us about your land" },
    ],
  },
  "interior-design-malaysia": {
    lead: "Planning the interior of a new home or a renovation? See how we work in our",
    links: [
      { to: "/services/interior-design/", label: "interior design service" },
      { to: "/contact/", label: "tell us about your space" },
    ],
  },
  "pam-member-in-architect-industry": {
    lead: "Hidi Lau is a LAM-registered architect and PAM member. Read",
    links: [
      { to: "/about/", label: "about our practice and credentials" },
      { to: "/contact/", label: "speak to a registered architect" },
    ],
  },
};

// Search result title and description for Journal posts whose headlines or summaries run too long for Google.
// A guide's own seoTitle still wins over the title here.
const SEARCH_META: Record<string, { title: string; description: string }> = {
  "rumah-teres-2-tingkat-malaysia": {
    title: "Rumah Teres 2 Tingkat: Saiz Lot, Keluasan dan Reka Bentuk",
    description:
      "Berapa saiz lot rumah teres 2 tingkat dan berapa luas yang boleh dibina? Kira keluasan lantai, lihat contoh keratan, dan dapatkan idea cahaya dan udara.",
  },
  "semi-d-house-malaysia": {
    title: "Semi-D House in Malaysia: Meaning, Lot Size and Setbacks",
    description:
      "What is a semi-D house (rumah berkembar)? Semi-D vs terrace, cluster and bungalow, minimum lot size, setbacks, how much you can build and shared wall rules.",
  },
  "pelan-rumah-malaysia": {
    title: "Pelan Rumah: Contoh, Cara Baca dan Saiz Bilik Minimum",
    description:
      "Contoh pelan rumah 3 bilik dan cara membacanya: isi set pelan untuk majlis, saiz bilik minimum UBBL, cara pelan dilukis dan siapa boleh mengemukakannya.",
  },
  "renovate-rumah-malaysia": {
    title: "Renovate Rumah di Malaysia: Permit, Pelan dan Dokumen",
    description:
      "Nak renovate rumah? Kerja yang memadai dengan permit kecil, kerja yang perlukan pelan dan CCC, dokumen majlis dan MBJB, serta denda jika tiada permit.",
  },
  "zhuangxiu-malaysia": {
    title: "马来西亚房屋装修指南：准证、图则与建筑师",
    description:
      "在马来西亚装修房子要申请准证吗？哪些小工程只需小型工程准证，哪些扩建要由建筑师等主要提交人呈交图则，新山市政厅要什么文件，没有批准就动工会怎样。",
  },
  "bina-rumah-atas-tanah-sendiri": {
    title: "Bina Rumah Atas Tanah Sendiri: Kelulusan yang Diperlukan",
    description:
      "Mahu bina rumah atas tanah sendiri? Syarat hak milik tanah, bila perlu kebenaran merancang, kelulusan pelan bangunan oleh majlis dan CCC sebelum masuk rumah.",
  },
  "yuran-arkitek-malaysia": {
    title: "Kos Arkitek Malaysia: Cara Kira Yuran Ikut Skala Fi LAM",
    description:
      "Berapa yuran arkitek di Malaysia? Skala minimum LAM: 10% kos kerja sehingga RM500,000 bagi rumah yang direka khas, contoh kiraan dan lima peringkat bayaran.",
  },
  "architect-fees-malaysia": {
    title: "Architect Scale of Minimum Fees Malaysia: Rates and Example",
    description:
      "The scale of minimum fees for architects in Malaysia: 10% of the cost of works up to RM500,000 for a custom house, a worked example and five payment stages.",
  },
  "house-extension-malaysia": {
    title: "House Extension Malaysia: Setback Rules, Approval and CCC",
    description:
      "Extending a terrace or semi-D? Setback rules (Johor Bahru: 6 m for front walls), which extensions need council approval, your neighbour's consent and the CCC.",
  },
  "shop-lot-renovation-malaysia": {
    title: "Shop Lot Renovation Malaysia: Do You Need a Permit?",
    description:
      "Yes, a shop lot or office renovation needs council approval before work starts. See when a simple permit is enough, when you need full plans, and Bomba rules.",
  },
  "fire-certificate-malaysia": {
    title: "Fire Certificate Malaysia: Which Buildings Need One",
    description:
      "Which buildings need a fire certificate (Sijil Perakuan Bomba), how it is applied for and renewed each year, when Bomba needs notice and where design comes in.",
  },
  "bungalow-house-design-malaysia": {
    title: "Bungalow House Design Malaysia: Rules, Layout and 3 Examples",
    description:
      "Bungalow house design in Malaysia: the setbacks (20 ft front, 10 ft sides and rear), the three-storey limit, by-law room sizes and three of our own bungalows.",
  },
  "double-storey-terrace-house-malaysia": {
    title: "Double Storey Terrace House Malaysia: Design Rules and Ideas",
    description:
      "Planning a double-storey terrace house (rumah teres 2 tingkat)? Lot size, setbacks, by-laws on daylight, air wells and party walls, and design ideas that work.",
  },
  "hiring-an-architect-in-johor-bahru": {
    title: "Hiring an Architect in Johor Bahru: When You Need One | HIDI Lau",
    description:
      "Building or renovating in Johor Bahru? See when the law requires a registered architect, what an interior designer can do, and how MBJB approval works.",
  },
  "house-renovation-malaysia": {
    title: "Minor Renovation Permit Malaysia: When Do You Need Plans?",
    description:
      "What counts as a minor renovation in Malaysia, when a minor works permit is enough, when an architect must submit plans, and how MBJB handles it in JB.",
  },
  "build-house-on-own-land-malaysia": {
    title: "Building a House on Your Own Land in Malaysia",
    description:
      "Building a house on your own land? See what your land title must allow, when you need planning permission, how plans are approved and when you get the CCC.",
  },
  "pam-member-in-architect-industry": {
    title: "PAM Membership Explained: PAM vs LAM Registered Architect",
    description:
      "What PAM membership means in Malaysia, how it differs from LAM registration, how an architect becomes a PAM corporate member, and why it matters when you hire one.",
  },
  "design-and-build-your-dream-house": {
    title: "How an Architect Takes Your Building From Concept to Handover",
    description:
      "The four stages of an architect-led build in Malaysia: concept and feasibility, drawings and council approval, procurement, then finishes and handover.",
  },
  "architecture-in-johor-bahru": {
    title: "Passive Cooling for Tropical Homes: An Architect in JB",
    description:
      "How orientation, cross-ventilation, roof design, wall materials and rainwater planning keep a Johor Bahru home cool, from an architect who designs there.",
  },
  "architecture-and-interior-design-planning": {
    title: "Architecture and Interior Design: Why Plan Them Together",
    description:
      "Why one architect and interior design team gives a better home: space planned from the start, fewer costly revisions and council rules checked early.",
  },
  "what-does-an-architect-do-malaysia": {
    title: "Architect in Malaysia: What They Do and When You Need One",
    description:
      "Architect services in Malaysia, stage by stage: design, council plans, site checks and the CCC. When you need a registered architect (Ar.) and how to check one.",
  },
  "certificate-of-completion-and-compliance-malaysia": {
    title: "CCC Malaysia: Certificate of Completion and Compliance Guide",
    description:
      "CCC means Certificate of Completion and Compliance (Form F): proof a Malaysian building matches its approved plans and is fit to occupy. Who signs it, and when.",
  },
};

const DEFAULT_NEXT_STEP: NextStep = {
  lead: "Thinking about your own project? Explore our",
  links: [
    { to: "/services/", label: "architecture and interior design services" },
    { to: "/contact/", label: "get in touch with our studio" },
  ],
};

// The page's own words around a guide, in the guide's language.
const UI = {
  en: {
    by: "By",
    allArticles: "All Articles",
    back: "Back to Journal",
    midPrompt: "Planning your own project? Send us a message and talk it through with our architect.",
    whatsapp: "WhatsApp our architect",
    or: ", or ",
    stop: ".",
    dateLocale: "en-GB",
  },
  ms: {
    by: "Oleh",
    allArticles: "Semua Artikel",
    back: "Kembali ke Jurnal",
    midPrompt: "Sedang merancang projek anda sendiri? Hantar mesej kepada kami dan bincangkannya dengan arkitek kami.",
    whatsapp: "WhatsApp arkitek kami",
    or: ", atau ",
    stop: ".",
    dateLocale: "ms-MY",
  },
  zh: {
    by: "作者：",
    allArticles: "所有文章",
    back: "返回文章列表",
    midPrompt: "正在计划自己的项目？发信息给我们，和我们的建筑师谈谈。",
    whatsapp: "WhatsApp 我们的建筑师",
    or: "，或",
    stop: "。",
    dateLocale: "zh-CN",
  },
} as const;

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const localGuide = getLocalGuide(slug);
  const [post, setPost] = useState<BlogPost | null>(localGuide || null);
  const [loading, setLoading] = useState(!localGuide);

  useEffect(() => {
    const guide = getLocalGuide(slug);
    if (guide) {
      setPost(guide);
      setLoading(false);
      return;
    }

    const fetchPost = async () => {
      setLoading(true);

      // 先用 slug 查
      let { data, error } = await supabase
        .from("HidiLauTable")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      // slug 找不到，再用 id 查
      if (!data) {
        const result = await supabase
          .from("HidiLauTable")
          .select("*")
          .eq("id", slug)
          .maybeSingle();
        data = result.data;
      }

      if (data) setPost(data);
      setLoading(false);
    };

    if (slug) fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="space-y-2 w-full max-w-2xl px-6">
            <div className="animate-pulse h-3 bg-muted w-1/4 mb-6" />
            <div className="animate-pulse h-6 bg-muted w-3/4 mb-4" />
            <div className="animate-pulse aspect-[16/9] bg-muted mb-8" />
            <div className="animate-pulse h-3 bg-muted w-full mb-2" />
            <div className="animate-pulse h-3 bg-muted w-full mb-2" />
            <div className="animate-pulse h-3 bg-muted w-2/3" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
            Article not found
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  const postDate = getPostDate(post);
  // A guide with its own address (/guides/<slug>/) keeps it as its canonical, with the slash.
  const pagePath = post.path || `/blog/${post.slug || post.id}`;
  const searchMeta = SEARCH_META[post.slug || ""];
  const description = searchMeta?.description || post.excerpt || `${post.title} — HIDI Lau Architect Journal`;
  // Repo guides import their cover from the build, so it comes as a root-relative path.
  const image = post.image?.startsWith("/") ? `https://hidilauarchitect.com${post.image}` : post.image;
  const lang = post.lang ?? "en";
  const t = UI[lang];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={post.seoTitle || searchMeta?.title || `${post.title} | HIDI Lau Architect`}
        description={description}
        path={pagePath}
        schema={getBlogPostingSchema({
          title: post.title || "",
          description,
          url: `https://hidilauarchitect.com${pagePath}`,
          image,
          author: post.author,
          datePublished: postDate,
          dateModified: getPostModified(post),
          inLanguage: post.lang,
        })}
        trailingSlash={pagePath.endsWith("/")}
        breadcrumbs={[
          { name: "Journal", path: "/blog/" },
          { name: post.title, path: pagePath },
        ]}
        image={image}
        type="article"
        lang={lang}
        alternates={post.alternates?.length ? [{ lang, path: pagePath }, ...post.alternates] : undefined}
      />
      <Header />
      <main className="flex-1">
        {/* Title bar */}
        <div className="border-b border-border py-10 px-6">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="min-w-0 sm:flex-1">
              <div className="flex items-center gap-4 mb-4">
                {post.tags && (
                  <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground border border-border px-2 py-1">
                    {post.tags.split(",")[0].trim()}
                  </span>
                )}
                {postDate && (
                  <time dateTime={postDate} className="text-[9px] tracking-[0.2em] text-muted-foreground">
                    {new Date(postDate).toLocaleDateString(t.dateLocale, {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "Asia/Kuala_Lumpur",
                    })}
                  </time>
                )}
              </div>
              <h1 className="text-xl md:text-2xl tracking-[0.12em] uppercase font-light text-foreground leading-relaxed">
                {post.title}
              </h1>
              {post.author && (
                <p className="text-[10px] tracking-[0.2em] text-muted-foreground mt-3 uppercase">
                  {t.by} {post.author}
                </p>
              )}
            </div>
            <Link to="/blog" className="group flex items-center gap-2 shrink-0">
              <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                {t.allArticles}
              </span>
              <div className="w-6 h-6 border border-border flex items-center justify-center transition-colors duration-300 group-hover:border-foreground">
                <ArrowUpRight
                  size={10}
                  className="text-muted-foreground group-hover:text-foreground transition-colors rotate-180"
                />
              </div>
            </Link>
          </div>
        </div>

        {post.image && (
          <div className="max-w-3xl mx-auto px-6 py-8">
            <img
              src={post.image}
              alt={post.title || ""}
              className="w-full h-auto object-contain rounded-none"
            />
          </div>
        )}

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
          {post.excerpt && (
            <p className="text-sm leading-8 text-muted-foreground font-light border-l-2 border-foreground pl-6 mb-10 italic">
              {post.excerpt}
            </p>
          )}
          {post.content && (() => {
            // Local guides get a WhatsApp prompt before their third section, so a reader
            // who is planning a project does not have to reach the end to ask.
            const parts = localGuide ? splitBeforeSection(post.content, 3) : [post.content];
            return (
              <>
                <div className={PROSE_CLASS} dangerouslySetInnerHTML={{ __html: parts[0] }} />
                {parts.length > 1 && (
                  <>
                    <aside className="my-10 border-y border-border py-8">
                      <p className="text-xs leading-8 text-muted-foreground font-light">
                        {t.midPrompt}
                      </p>
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("guide_mid")}
                        data-lz="whatsapp_guide_mid"
                        className="mt-4 inline-flex items-center gap-3 border border-foreground px-6 py-3 text-[10px] tracking-[0.25em] uppercase text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
                      >
                        {t.whatsapp}
                        <ArrowUpRight size={12} />
                      </a>
                    </aside>
                    <div className={PROSE_CLASS} dangerouslySetInnerHTML={{ __html: parts[1] }} />
                  </>
                )}
              </>
            );
          })()}
          {(() => {
            const next = NEXT_STEPS[post.slug || ""] || DEFAULT_NEXT_STEP;
            return (
              <p className="mt-12 pt-8 border-t border-border text-xs leading-8 text-muted-foreground font-light">
                {next.lead}
                {lang !== "zh" && " "}
                <Link to={next.links[0].to} className="text-foreground underline underline-offset-4">
                  {next.links[0].label}
                </Link>
                {t.or}
                <Link to={next.links[1].to} className="text-foreground underline underline-offset-4">
                  {next.links[1].label}
                </Link>
                {t.stop}
              </p>
            );
          })()}
          {localGuide && (
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              data-lz="whatsapp_guide_end"
              className="mt-8 inline-flex items-center gap-3 border border-foreground px-6 py-3 text-[10px] tracking-[0.25em] uppercase text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              {t.whatsapp}
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>

        {/* Back to blog */}
        <div className="border-t border-border px-6 py-10">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-3"
            >
              <div className="w-8 h-px bg-muted-foreground group-hover:w-12 transition-all duration-300" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                {t.back}
              </span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetail;