/*
  EVERYTHING SHOWN ON THE SITE IS LISTED HERE. The newest item always goes first in its list.

  To add a newsletter
    1. Make a folder img/newsletters/YYYY-MM/ and save every page in it twice:
       1.webp  (1800 px wide, for reading)   and   1-s.webp  (760 px wide, for the page), then 2.webp, 2-s.webp ...
    2. Add { id: "YYYY-MM", title: "Month YYYY", pages: ["what page 1 shows", "what page 2 shows", ...] } at the top of newsletters.
       The newest three issues show all their pages. Older ones move to "Earlier issues" by themselves.

  To add a painting
    1. Save img/art/name-of-painting.webp (2600 px on the long side) and img/art/name-of-painting-s.webp (1404 px).
       Keep the transparent edges.
    2. Add { id: "name-of-painting", title: "Name of painting", size: [width, height of the large picture] } at the top of art.
       Add wide: true to give a painting a whole row to itself.

  To add a poster, save img/posters/name.webp (up to 2048 px wide). To add slides, save img/slides/name/1.webp, 2.webp ... (1920 px wide).
  Posters and slides need one picture each, with no -s version.
  In titles, *stars* make italics.

  The works are for viewing only. Online, name.webp is stored locked, as name.bin. The function "lock" in index.html locks and unlocks.
  Never upload the .webp files of the works themselves.
*/
window.PORTFOLIO = {
  newsletters: [
    {
      id: "2026-11",
      title: "November 2026",
      pages: [
        "FY2027 research grant recipients",
        "Special talk: The Minds We Make",
        "Six new international publications",
        "FY2027 faculty grants",
        "Research grants for the southern border provinces",
        "Jacobs CIFAR Research Fellowships",
        "APF grant for serious mental illness research",
        "EASP meeting on political emotions",
        "9th ACBTA Congress in Tokyo",
        "ACP2027 call for papers"
      ]
    },
    {
      id: "2026-10",
      title: "October 2026",
      pages: [
        "Celebrating excellence and welcoming scholars",
        "Grant success and new publications",
        "Internal grants",
        "Take Your Research Global",
        "External grants: NRCT inventor grants",
        "External grants: JSPS fellowships in Japan",
        "Conference news: Belgrade and Seattle",
        "AASP 2027 in Cairns",
        "Research support and facilities"
      ]
    }
  ],

  posters: [
    { id: "welcome-robin-goodwin", title: "Welcome poster for Professor Robin Goodwin, University of Warwick", size: [1587, 1587] },
    { id: "welcome-tilman-schulte", title: "Welcome poster for Professor Tilman Schulte, Palo Alto University", size: [2048, 2048] }
  ],

  slides: [
    {
      id: "fear",
      title: "Fear of Negative Evaluation among University Students",
      note: "A review of ten studies on emotion regulation and coping. Presented with Jean (Pantira).",
      slides: [
        "Title",
        "Background",
        "Research question",
        "Selection process",
        "Selection criteria",
        "Samples",
        "Design and methods",
        "Aims and findings",
        "Aims and findings, continued",
        "Three related groups of constructs",
        "Strategies often regarded as maladaptive",
        "But not only maladaptive strategies",
        "Comparison within the same study",
        "The sense of difficulty in regulating emotions",
        "The gap between frequency and effectiveness",
        "Lower psychological resources",
        "Same construct, different framing",
        "Answer to the research question",
        "Limitations of evidence",
        "Limitations: samples and contexts",
        "Meanings and importance of findings",
        "Recommendations for applications",
        "Recommendations for further research",
        "References, part 1",
        "References, part 2",
        "References, part 3"
      ]
    },
    {
      id: "v-care",
      title: "Building Value through V-Care",
      note: "The constructivist paradigm, explained through a hand-spray sanitizer. In Thai and English.",
      slides: [
        "Title",
        "The constructivist paradigm",
        "What the paradigm allows us to claim",
        "How this presentation differs",
        "The importance of self-care",
        "Take care of yourself and your loved one",
        "User stories: medical staff",
        "User stories: a family",
        "User stories: students",
        "User stories: a cat owner",
        "User stories: a traveler",
        "User stories: office workers",
        "V-Care for yourself and for our world",
        "Closing picture"
      ]
    }
  ],

  art: [
    { id: "friends-under-the-red-flame-tree", title: "Friends under the red flame tree", size: [2600, 1449], wide: true },
    { id: "golden-flower-trees-by-the-pond", title: "Golden flower trees by the pond", size: [2600, 1476] },
    { id: "rainy-autumn-in-london", title: "Rainy autumn in London", size: [2600, 2077] },
    { id: "golden-rice-terraces-at-harvest", title: "Golden rice terraces at harvest", size: [1887, 2600] },
    { id: "mountain-village", title: "Mountain village", size: [1885, 2600] },
    { id: "heart-of-hands-over-the-sunset-sea", title: "Heart of hands over the sunset sea", size: [2600, 1827] },
    { id: "san-francisco-red-bridge-in-fog", title: "San Francisco red bridge in fog", size: [2600, 1655] },
    { id: "great-hall-with-purple-tree", title: "Great hall with purple tree", size: [2600, 1779] },
    { id: "under-the-rain-tree", title: "Under the rain tree", size: [2600, 1246], wide: true },
    { id: "morning-tea-and-notebook", title: "Morning tea and notebook", size: [2600, 1644] },
    { id: "bilbao-rowing-boat-at-sunset", title: "Bilbao rowing boat at sunset", size: [2600, 1497] },
    { id: "auditorium", title: "Auditorium", size: [2600, 1790] },
    { id: "park-with-water-bikes", title: "Park with water bikes", size: [2600, 1478] },
    { id: "talking-with-a-psychologist", title: "Talking with a psychologist", size: [2600, 1757] },
    { id: "writing-desk", title: "Writing desk", size: [2600, 1445] },
    { id: "golden-gate-bridge", title: "Golden Gate Bridge", size: [2600, 1471] },
    { id: "hands-making-a-heart", title: "Hands making a heart", size: [2600, 1649] },
    { id: "london-street", title: "London street", size: [2600, 1953] },
    { id: "bilbao-riverside", title: "Bilbao riverside", size: [2600, 1348] }
  ],

  translations: [
    {
      field: "Fiction",
      from: "en",
      source: "He heard it had once been a thriving mill and mining town…",
      target: "เขาได้ยินมาว่าที่นี่เคยเป็นเมืองโรงงานและเหมืองแร่ที่รุ่งเรือง",
      credit: "Source: *The Fallen* by David Baldacci"
    },
    {
      field: "Public policy",
      from: "en",
      source: "Planning, funding and developing Auckland’s transport system is one of central and local government’s biggest transport challenges.",
      target: "การวางแผน จัดสรรงบประมาณ และพัฒนาระบบขนส่งของโอ๊คแลนด์ ถือเป็นหนึ่งในความท้าทายที่ใหญ่ที่สุดด้านการขนส่งของรัฐบาลกลางและรัฐบาลท้องถิ่น",
      credit: "Source: Auckland Transport Alignment Project, terms of reference"
    },
    {
      field: "Contracts",
      from: "th",
      source: "…หากสิ่งของตามสัญญานี้เกิดชำรุดบกพร่องหรือขัดข้องอันเนื่องมาจากการใช้งานตามปกติ ผู้ขายจะต้องจัดการซ่อมแซมหรือแก้ไขให้อยู่ในสภาพที่ใช้การได้ดีดังเดิม…",
      target: "…if the items under this contract are found to be defective or malfunction due to normal usage, the seller must repair or rectify the issues to restore them to good working condition…",
      credit: "Source: sale contract, warranty clause"
    },
    {
      field: "Court documents",
      from: "th",
      source: "ขอขยายยื่นคำให้การ",
      target: "Request for Extension of Time to File Statement of Defense",
      credit: "Source: court petition form"
    },
    {
      field: "Life sciences",
      from: "th",
      source: "ส่งเอกสารรับรอง (ต่ออายุ)",
      target: "Transmittal of Certificate of Approval (Renewal)",
      credit: "Source: research ethics letter"
    }
  ],

  publications: [
    { year: 2025, title: "Performing Identity: Deconstructing Race and Gender in Brit Bennett’s *The Vanishing Half*", journal: "Critique: Studies in Contemporary Fiction", where: "1–16", url: "https://doi.org/10.1080/00111619.2025.2491436" },
    { year: 2024, title: "Performing a Girl in *The Danish Girl*", journal: "Journal of Studies in the English Language", where: "19(1), 1–24", url: "https://so04.tci-thaijo.org/index.php/jsel/article/view/269717" },
    { year: 2023, title: "Wedding Industrial Complex in Celia Laskey’s *So Happy for You*", journal: "Journal of Studies in the English Language", where: "18(2), 24–44", url: "https://so04.tci-thaijo.org/index.php/jsel/article/view/266162" },
    { year: 2023, title: "Becoming a woman in *Man into Woman*", journal: "Journal of Studies in the English Language", where: "18(1), 39–52", url: "https://so04.tci-thaijo.org/index.php/jsel/article/view/261301" },
    { year: 2023, title: "Disciplining control in Charlotte Brontë’s *Villette*", journal: "Manutsat Paritat: Journal of Humanities", where: "45(1)", url: "https://so06.tci-thaijo.org/index.php/mpjh/article/view/257541" },
    { year: 2022, title: "Gothic, gender, and power in Charlotte Brontë’s *Villette*", journal: "Manutsat Paritat: Journal of Humanities", where: "44(2)", url: "https://so06.tci-thaijo.org/index.php/mpjh/article/view/257303" },
    { year: 2020, title: "Transgender people’s deterritorialization in Arundhati Roy’s *The Ministry of Utmost Happiness* and Trace Peterson’s “After Before and After”", journal: "Manusya: Journal of Humanities", where: "23(1), 116–126", url: "https://brill.com/view/journals/mnya/23/1/article-p116_116.xml" }
  ]
};
