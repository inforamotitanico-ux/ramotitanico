// src/lib/articles-data.ts
const sketchingDissentPdf = "/articles/SKETCHING DISSENT.pdf";

const comparativeStudyPdf = "/articles/COMPARATIVE STUDY OF HUMAN AND MACHINE TRANSLATIONS.pdf";

const hydrosocialCyclePdf = "/articles/The Hydrosocial Cycle Water as Culture.pdf";

const mynameisjahan = "/articles/My Name Is Jahan” Queer Time, Anti-Futurity, and the Refusal of Reproductive Temporality in Saad T. Farooqi’s White World.pdf";

const theidology = "/articles/The Ideology of Standard English and Cultural Alienation in Pakistan.pdf";
// Article Interface
export interface Article {
  slug: string;
  title: string;
  authors: string;
  pages: string;
  pdf: string;
  abstract: string;
  keywords: string[];
}

// Issue Interface
export interface Issue {
  volume: string;
  year: string;
  articles: Article[];
  // Optional fields for future use
  coverImage?: string;
  description?: string;
  editor?: string[];
  issn?: string;
  publishedDate?: string;
}

// Individual articles data
export const articles: Article[] = [
  {
  slug: "sketching-dissent",
  title: "SKETCHING DISSENT: MULTIMODAL HUMOUR AND NONVIOLENT RESISTANCE IN PAKISTANI COMICS",
  authors: "A. Sehrish, A. Mahwish, A. Afshan",
  pages: "1–17",
  pdf: sketchingDissentPdf,
  abstract: "Comics are widely recognized as powerful multimodal texts that serve as a site of negotiation for identity, ideology, power, and social change. The present study examines two Pakistani comic series, Paasban – The Guardian and Team Muhafiz, and how they function as sites for cultural commentary, civic involvement, and nonviolence. The research employs qualitative multimodal discourse analysis (MDA), based on Systemic Functional Grammar (SFG) by Halliday and the Visual Grammar Framework (VGF) by Kress and van Leeuwen. 14 representative comic images were selected using a purposive sampling technique from Paasban – The Guardian and Team Muhafiz, resulting in 20 analytical units for qualitative multimodal discourse analysis (MDA). The results indicate that the comics employ humor, irony, visual contrast, and symbolic inversion to critically engage with issues related to governance, gender norms, public health, education, and community responsibility. Textually, the ideological tensions are highlighted through verbal and relational processes, whereas collective action and social intervention are highlighted through material processes. Visually, gaze, framing, color, and positioning further emphasize empowerment and civic responsibility. The study concludes that the Pakistani comics not only serve the purpose of entertainment but also serve as spaces of public discourse, which run against the dominant narrative and showcase socially relevant and culturally resonant forms of awareness and resistance.",
  keywords: [
    "Pakistani comics",
    "Multimodality",
    "Visual Grammar",
    "Systemic Functional Grammar",
    "Humor",
    "Cultural Representation",
    "Nonviolent Resistance"
  ]
},
 {
  slug: "comparative-study-human-machine-translations-li-bai-changgan-ballads",
  title: "COMPARATIVE STUDY OF HUMAN AND MACHINE TRANSLATIONS: A LINGUISTIC ANALYSIS OF LI BAI'S CHANGGAN BALLADS",
  authors: "U. Inam, F. Laiba",
  pages: "18–31",
  pdf: comparativeStudyPdf,
  abstract: "This research conducts a comparative study of human and machine translation through a linguistic analysis of Li Bai’s Changgan Ballads translated by Ezra Pound and Meta AI. Employing Fairclough’s 3D model as a theoretical framework, this research examines the translations from semantic, pragmatic, and syntactic perspectives. The study aims to investigate the differences and similarities between human and machine translation in conveying the meaning of the poem. The analysis reveals the strength and limitations of both human and machine translation. The findings of this study contribute to a better understanding of the complexities of translation and the potential of machine translation in conveying the essence of classical poetry.",
  keywords: [
    "Human translation",
    "machine translation",
    "Fairclough 3D model",
    "semantics",
    "pragmatics",
    "syntax",
    "Li Bai’s Changgan Ballads",
    "Ezra Pound, Meta AI"
  ]
},
{
  slug: "hydrosocial-cycle-water-culture-smallholder-irrigation-zimbabwe",
  title: "THE HYDROSOCIAL CYCLE: WATER AS CULTURE, NOT JUST RESOURCE; REIMAGINING SMALLHOLDER IRRIGATION DEVELOPMENT IN ZIMBABWE",
  authors:"P. Vimbai, R. Lorraine, Z. Shingirirai, C. Tendai",
  pages: "32-47",
  pdf: hydrosocialCyclePdf,
  abstract: "Conventional irrigation development has historically conceptualized water as a measurable and controllable physical resource whose efficient allocation can be secured through engineering design, institutional regulation, and economic optimization. While such approaches have improved agricultural productivity in many contexts, they have repeatedly failed to produce durable outcomes in Zimbabwe’s smallholder irrigation schemes. Existing scholarship on Zimbabwean smallholder irrigation has concentrated overwhelmingly on technical performance, engineering design, institutional governance and economic efficiency, giving comparatively little sustained attention to the cultural, political, historical and social dimensions through which water is experienced and governed. This conceptual research article addresses that gap by mobilizing the hydrosocial cycle to reframe water as simultaneously material, cultural, political and social, a hybrid that both shapes and is shaped by relations of power, memory, identity and everyday practice. Through a critical literature review supported by four illustrative Zimbabwean irrigation schemes, Mushandike, Silalatshani, Chitora and Tokwe-Mukosi, the paper demonstrates how engineering interventions have frequently overlooked local water cultures, customary governance systems and community meanings attached to rivers, wetlands and sacred pools, contributing to institutional conflict, weak local ownership and long-term scheme decline. The paper argues that sustainable smallholder irrigation requires integrating hydraulic expertise with social memory, customary institutions and participatory governance, and it advances hydrosocial theory into the context of post-colonial smallholder irrigation in Southern Africa. In doing so, it contributes to contemporary debates in Environmental Humanities, Human Geography, Political Ecology, Water Governance and African Development Studies",
  keywords: [
    "hydrosocial cycle",
    "smallholder irrigation",
    "political ecology",
    "water governance",
    "environmental humanities",
    " Zimbabwe",
  ]
},
 {
  slug: "my-name-is-jahan-queer-time-anti-futurity-refusal-reproductive-temporality-white-world",
  title: "“My Name Is Jahan”: Queer Time, Anti-Futurity, and the Refusal of Reproductive Temporality in Saad T. Farooqi’s White World",
  authors:"J. Mudassar",
  pages: "48-58",
  pdf: mynameisjahan,
  abstract: "This article examines the construction of queer temporality and anti-futurity in Saad T. Farooqi’s dystopian novel, White World (2024) through the theoretical lenses of Lee Edelman’s reproductive futurism and Jack Halberstam’s queer time. Set in a 2083 Pakistan where a nuclear catastrophe has “burned the sky away,” the novel depicts a state organized around the fantasy of “New Pakistan”; a walled city for “true Muslims” from which queer, trans, and apostate bodies are violently expelled to the Badlands. This article argues that White World represents the Pakistani state’s investment in heteronormative reproduction as a logic of exclusion that renders queer lives impossible. Against this, the novel constructs alternative temporalities through its queer and trans characters: Jahan, whose transition reclaims time from biological determinism; Kanz, whose gay identity is pathologized yet persists; and the children of the shelter, who survive the state’s violence and inherit the ruins to imagine a future outside reproductive logic. The article demonstrates how Farooqi reconfigures the figure of the child—moving from Edelman’s emblem of heteronormative futurity to a survivor who builds queer futures from waste. Ultimately, this reading positions White World as a crucial contribution to South Asian speculative fiction and queer postcolonial studies, offering a vision of futurity that is neither despair nor assimilation but a precarious, care-based survival.",
  keywords: [
    "queer temporality",
    "anti-futurity",
    "reproductive futurism",
    "dystopian fiction",
    "transgenderstudies",
  ]
},
{
  slug: "ideology-standard-english-cultural-alienation-pakistan-textbook-analysis-khyber-pakhtunkhwa",
  title: "The Ideology of Standard English and Cultural Alienation in Pakistan: A Content Analysis of English Textbooks in Non-Elite Private Primary Schools in Khyber Pakhtunkhwa",
   authors: "K. Bilal, A. Lubna, I. Romaisa",
    pages: "59–73",
    pdf: theidology,
  abstract: "This study investigates the presence and propagation of standard language ideology and cultural alienation in the English textbook used in primary schools across Khyber Pakhtunkhwa, Pakistan. While English is positioned as a global language of power and opportunity, this research highlights how it simultaneously reinforces cultural and linguistic hierarchies through educational content. This study analyzed a grade 3 English textbook from a non-elite private school using qualitative content analysis. The study employs the theoretical frameworks of linguistic neo-imperialism and standard language ideology to examine how the textbook depicts Western culture, language, and values, often normalizing them as superior or universal. The findings reveal a strong emphasis on Western literary content, visual representation, and cultural practices, while local cultural identities and literature are underrepresented or distorted. The research also uncovers hidden ideological patterns in curriculum design, reflecting how educational policy decisions privilege Western norms over local realities: such content fosters identity dislocation, cultural hybridity, and alienation among students. Additionally, the selection of textbooks suggests a lack of accountability in aligning curricular content with Pakistan’s cultural, religious, and linguistic context. This study argues that the uncritical adoption of such content perpetuates linguistic and cultural hegemony. It calls for a reassessment of language policy and textbook development practices to ensure educational materials foster inclusive, locally grounded identities. The research contributes to ongoing debates on post-colonial language planning, identity formation, and ideological control in multilingual education systems.",
  keywords: [
    "linguistic neo-imperialism",
    "standard language ideology",
    " English textbooks",
    "cultural imperialism",
    "identity",
    "qualitative content analysis",
  ]
},

];

// Issues data - easy to add more issues in the future
export const issues: Issue[] = [
  {
    volume: "Volume 1, Issue 1",
    year: "2026",
    articles: articles,
    // Optional metadata for future use
    // description: "Inaugural issue featuring groundbreaking research",
    // editor: ["Dr. Editor Name"],
    // issn: "1234-5678",
    // publishedDate: "January 2026"
  },
  // Future issues can be added here:
  // {
  //   volume: "Volume 2, Issue 1",
  //   year: "2027",
  //   articles: [...],
  //   description: "Special issue on AI in Education"
  // }
];

// ==================== HELPER FUNCTIONS ====================

// Get the latest issue (most recent)
export const getLatestIssue = (): Issue => {
  // Sort by year and get the first one
  const sorted = [...issues].sort((a, b) => Number(b.year) - Number(a.year));
  return sorted[0];
};

// Get the latest articles (for current issue page)
export const getLatestArticles = (): Article[] => {
  return getLatestIssue().articles;
};

// Get issue by volume number
export const getIssueByVolume = (volume: string): Issue | undefined => {
  return issues.find(issue => issue.volume === volume);
};

// Get issue by year
export const getIssueByYear = (year: string): Issue | undefined => {
  return issues.find(issue => issue.year === year);
};

// Get all issues sorted by year (newest first)
export const getIssuesByYear = (descending: boolean = true): Issue[] => {
  return [...issues].sort((a, b) => 
    descending ? Number(b.year) - Number(a.year) : Number(a.year) - Number(b.year)
  );
};

// Get articles from a specific year
export const getArticlesByYear = (year: string): Article[] => {
  const issue = getIssueByYear(year);
  return issue ? issue.articles : [];
};

// Get article by title
export const getArticleByTitle = (title: string): Article | undefined => {
  // Search across all issues
  for (const issue of issues) {
    const article = issue.articles.find(a => a.title === title);
    if (article) return article;
  }
  return undefined;
};

// Get article by index (from latest issue)
export const getArticleByIndex = (index: number): Article | undefined => {
  return getLatestIssue().articles[index];
};

// Search articles by keyword
export const searchArticles = (query: string): Article[] => {
  const searchTerm = query.toLowerCase();
  const results: Article[] = [];
  
  for (const issue of issues) {
    const matched = issue.articles.filter(article => 
      article.title.toLowerCase().includes(searchTerm) ||
      article.authors.toLowerCase().includes(searchTerm)
    );
    results.push(...matched);
  }
  
  return results;
};

// Get total count of articles across all issues
export const getTotalArticlesCount = (): number => {
  return issues.reduce((total, issue) => total + issue.articles.length, 0);
};

// Get article count by year
export const getArticleCountByYear = (year: string): number => {
  const issue = getIssueByYear(year);
  return issue ? issue.articles.length : 0;
};

// Get all unique authors
export const getAllAuthors = (): string[] => {
  const authorSet = new Set<string>();
  
  for (const issue of issues) {
    for (const article of issue.articles) {
      const authors = article.authors.split(',').map(a => a.trim());
      authors.forEach(author => authorSet.add(author));
    }
  }
  
  return Array.from(authorSet);
};

// Check if there are multiple issues
export const hasMultipleIssues = (): boolean => {
  return issues.length > 1;
};

// Get issue summary for display
export const getIssueSummary = (issue: Issue): string => {
  return `${issue.volume} (${issue.year}) - ${issue.articles.length} articles`;
};