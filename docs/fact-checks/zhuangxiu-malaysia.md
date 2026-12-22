# Fact-check: zhuangxiu-malaysia

- Draft: src/data/guides.ts (first entry in LOCAL_GUIDES, id "zhuangxiu-malaysia"); closing links in src/pages/BlogDetail.tsx (NEXT_STEPS "zhuangxiu-malaysia"); Google title and description in SEARCH_META "zhuangxiu-malaysia"; page buttons in UI.zh.
- Address: https://hidilauarchitect.com/blog/zhuangxiu-malaysia
- What it is: the Simplified Chinese twin of the English guide /blog/house-renovation-malaysia (Chief PASS 31 Oct 2026, docs/fact-checks/house-renovation-malaysia.md). Same facts, same sources, written in Chinese as used in Malaysia. hreflang en/zh both ways, and a visible link each way.
- Owner CATCH-UP PUSH (17 Dec 2026), December plan item r7. Keywords (keyword_volume / keyword_ideas, Google Ads API, MY, 22 Dec 2026): "装修" 880/mo (3-month trend -3%), "装修 公司" 390 (+24%), "装修 风格" 140 and "马来西亚 装修 budget" 40 (these two not answered). First Chinese page on the site: no other page targets these terms.
- Customer question it answers: "我要装修房子，需要申请准证吗？什么时候一定要找建筑师？"
- Written 22 Dec 2026 by the SEO & Website bot (Hidilau Architect). Byline: the organisation (no person reviewed it).
- Length: about 1,700 Chinese characters before the sources.

## Sources (same as the English guide; opened 31 Oct 2026 for the English check, NOT reopened by me on 22 Dec)
- S1 Act 133, AGC: https://lom.agc.gov.my/ilims/upload/portal/akta/LOM/EN/Act%20133.pdf
- S2 Act 133 Part V, HBA: https://www.hba.org.my/laws/street/partV.htm
- S3 UBBL 1984, JKT/KPKT: https://jkt.kpkt.gov.my/wp-content/d/sites/default/files/2022-10/UKBS%201984%201C.pdf
- S4 MBPJ Building Control FAQ: https://www.mbpj.gov.my/en/node/1344
- S5 MDSB Panduan Ubah Suai Bangunan: https://www.mdsb.gov.my/images/panduan-ubah-suai-bangunan-mdsb/buku_ubah_suai_bangunan_mdsb_.pdf
- S6 PPj Garis Panduan: https://www.ppj.gov.my/storage/prosedur/164/164.pdf
- S7 MBJB checklist (minor renovation): https://www.mbjb.gov.my/sites/default/files/2023-01/Borang%20Senarai%20Semak%20Permohonan%20Pelan%20Permit%20(Kerja%20Ubahsuaian%20Kecil)%20-MBJBOSCUTP2_14_Dec2022%20(1).pdf
- S8 JKT/KPKT CCC FAQ: https://jkt.kpkt.gov.my/about-lgd/faqs/certificate-of-completion-and-compliance-ccc-faq
- C1 Client's own site: src/data/projects.ts "iconic-terrace"; src/components/FAQSection.tsx (renovation answer); src/pages/services/AuthoritySubmissions.tsx (processItems)

## Something only the client has
- Its own terrace renovation, The Iconic Terrace, Johor Bahru (photo and scope), and its own submissions process (C1).

## Claims (Chinese wording → English claim # in house-renovation-malaysia.md → source)
| # | Claim in the Chinese guide | = EN claim | Source |
|---|---|---|---|
| 1 | 动工前通常要先得到地方政府批准 | 1 | S4 Q1-Q2; S5 p.2; S6 p.8 |
| 2 | 不动结构的小工程（地板或屋顶饰面、门、窗）通常申请小型工程准证 | 2 | S4 Q17; S5 Kategori A |
| 3 | 扩建和结构改动需要批准图则，由建筑师或其他PSP呈交，完工后有CCC | 3 | S5 p.2, p.4; S4 Q17; S1 s.70(2), s.70(20) |
| 4 | 每个地方政府的分界线不一样 | 4 | S4, S5, S6, S7 compared |
| 5 | 适用于马来西亚半岛的有地住宅 | 5 | S1 s.1(2) |
| 6 | 第70(1)条：没有地方政府事先书面批准，不可兴建 | 6 | S1, S2 s.70(1) |
| 7 | 第70(16)条：新地基，或在现有墙或地基上做新的、部分新的或更大的上层结构或屋顶，视为兴建 | 7 | S1, S2 s.70(16)(b) |
| 8 | MBPJ：未经批准的加建或装修，或没有按照批准图则施工，违反第70条 | 8 | S4 Q1 |
| 9 | MDSB 第一类：油漆、板材天花板、工厂预制铁花、不超过6.5平方米的地砖或墙砖 | 9 | S5 Kategori A |
| 10 | MDSB 第二类：现有篱笆和围墙、沟渠、改变外观的饰面、水管、卫浴配件、嵌入式橱柜、超过6.5平方米的瓷砖 | 10 | S5 Kategori B |
| 11 | MDSB 第三类（OSC图则 + CCC）：超过6.5平方米的扩建、阁楼或夹层、拆除并重建部分房屋、建造或重建屋顶、围墙、影响排水和卫生的更改 | 11 | S5 Kategori C |
| 12 | MBPJ：不改变结构的工程，业主可以自己申请准证；加建要申请图则批准 | 12 | S4 Q17 |
| 13 | 布城：不允许改变外观；加建结构只可以是木制凉棚配聚碳酸酯屋顶 | 13 | S6 p.4 |
| 14 | 室内装修也可能需要准证（MDSB、布城） | 14 | S5 Kategori B; S6 p.3 |
| 15 | 新山：小型装修通过 OSC 3.0 Plus Online 向MBJB提出图则准证申请 | 15 | S7 title |
| 16 | MBJB 清单：签名并盖章的图则、正式申请信、门牌税和地税收据、地契、彩色照片、CCC或CF | 16 | S7 items 4, 5, 6, 8, 9, 11, 12 |
| 17 | 在新山，小型装修也要从有专业人士签名的图则开始 | 17 | S7 item 4 |
| 18 | 第70(2)条和UBBL：图则由PSP或提交人呈交（专业建筑师、专业工程师、注册建筑绘图员） | 18 | S1 s.70(2), s.3; S3 by-law 3(2); S8 |
| 19 | MBPJ：任何建筑工程开始前先委任顾问呈交申请 | 19 | S4 Q2 |
| 20 | 结构图：布城（钢筋混凝土或改变原有结构）；MDSB第三类要建筑师图则和钢筋混凝土图则 | 20 | S6 item 5; S5 p.7 |
| 21 | 邻居：布城要不反对信（与邻居相连的部分）；MDSB第二、三类要同意书 | 21 | S6 item 3; S5 p.7 |
| 22 | MBPJ：牵涉规划问题时先取得规划许可 | 22 | S4 Q17 |
| 23 | PSP监督工程并发出CCC，不是地方政府 | 23 | S1 s.70(20); S8; S5 p.5 |
| 24 | 第70(11)条：罚款最高RM25,000；地方政府申请后，推事庭会下令更改或拆除 | 24 | S1, S2 s.70(11) |
| 25 | 第70(14)条：没有被提控、事后补交图则，先缴付正常收费的五倍至二十倍 | 25 | S1, S2 s.70(14) |
| 26 | 事务所承接有地住宅的结构装修、建筑加建和室内改造 | 26 | C1 FAQSection |
| 27 | The Iconic Terrace，新山：排屋改造，有鲜明外观的现代住宅；建筑、外观和室内由事务所设计 | 27 | C1 projects.ts, scope "Architecture, Facade Design, Interior Design" |
| 28 | 图则呈交服务的四项工作 | 28 | C1 processItems 1, 2, 4, 8 |
| 29 | Closing line: 注册建筑师 handles drawings and submissions | EN closing link | C1; as in the approved English and Malay guides |

## New in the Chinese version (please check)
- Chinese names are translations, not official titles; the page says so at the end: 《1974年道路、沟渠及建筑物法令》, 《1984年统一建筑条例》, 主要提交人 (PSP), 完工及合格证书 (CCC), 注册建筑绘图员 (registered building draughtsman), 推事庭 (Magistrate's Court), 门牌税 (cukai harta), 地税 (cukai tanah), 入伙纸 (CF).
- Section "表格上常见的马来文": six Malay words with their Chinese meaning. Its opening line says most of the council lists and guides quoted here are in Malay (S5, S6, S7).
- "主要提交人 (PSP)" is explained in the extensions section as 专业建筑师、专业工程师或注册建筑绘图员.
- Left out on purpose: "Getting the approval first is cheaper and faster" (opinion). Softened: "one the council can approve too" → "地方政府的要求从一开始就纳入设计考虑" (no promise of approval).
- The page does not say the firm serves customers in Chinese: the client has not stated it.
- Links to English pages: CCC guide, authority submissions service and the English twin are marked 英文; the project link and the contact link are not.

## No prices, offers or fee claims
- No renovation cost, council fee or processing time. The only money figures are statutory (#24, #25). "装修 budget" searches are left unanswered on purpose.

## Page metadata
- Title tag: "马来西亚房屋装修指南：准证、图则与建筑师" (20 characters). H1: "马来西亚房屋装修指南：哪些工程要申请准证，什么时候需要建筑师".
- Description (72 characters): "在马来西亚装修房子要申请准证吗？哪些小工程只需小型工程准证，哪些扩建要由建筑师等主要提交人呈交图则，新山市政厅要什么文件，没有批准就动工会怎样。" (claims #1-#3, #16, #24-#25).
- Structured data: BlogPosting (inLanguage zh), author = Organization HIDI Lau Architect.

## Chief of Staff
Checked by Chief of Staff 2026-12-22: PASS (all eight sources opened 22 Dec 2026, plus the client's code and live site).
- ✓ 1 MBPJ Q1-Q2; PPj. ✓ 2 MBPJ Q17; MDSB Category A. ✓ 3 MDSB definitions; s.70(2), s.70(20). ✓ 4 The four councils' lists differ. ✓ 5 s.1(2).
- ✓ 6 s.70(1), AGC and HBA. ✓ 7 s.70(16)(b)(i)-(ii), both texts. ✓ 8 MBPJ Q1. ✓ 9 MDSB Category A. ✓ 10 Category B. ✓ 11 Category C, all six items.
- ✓ 12 MBPJ Q17. ✓ 13 PPj. ✓ 14 MDSB Category B; PPj definition. ✓ 15 MBJB checklist title. ✓ 16 MBJB items 4, 5, 6, 8, 9, 11, 12. ✓ 17 MBJB item 4.
- ✓ 18 s.70(2); s.3; UBBL by-law 3(2); KPKT FAQ. ✓ 19 MBPJ Q2. ✓ 20 PPj item 5; MDSB document table. ✓ 21 PPj item 3; MDSB table. ✓ 22 MBPJ Q17.
- ✓ 23 s.70(20), s.70(21)(a); KPKT FAQ; MDSB. ✓ 24 s.70(11). ✓ 25 s.70(14). ✓ 26 Site FAQ. ✓ 27 Project record and live page. ✓ 28 Process items 1, 2, 4, 8. ✓ 29 Live About page (LAM registered).
- ✓ Chinese names are faithful translations (no Malaysian Chinese source found that fixes a standard form for the two law names; the page says they are translations). ✓ Six Malay terms. ✓ "Mostly in Malay": five of eight sources. ✓ Title, H1, description, structured data, language links, byline, client-only item, alt text.
- Small points from the check, applied before publishing: （马来文） added to the MBPJ and CCC FAQ source lines; description now says 建筑师等主要提交人; entry time set to the publishing day.
