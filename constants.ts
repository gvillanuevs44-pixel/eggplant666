import { BookProject, Paper } from './types';

export const BOOKS: BookProject[] = [
  {
    id: '1',
    title: "The Silent Typographer",
    category: "Book Layout",
    description: "A complete redesign of a classic design theory textbook, focusing on grid systems and readability.",
    imageUrl: "https://picsum.photos/600/800?random=1",
    year: "2023",
    role: "Lead Designer"
  },
  {
    id: '2',
    title: "Modern Poetry Anthology",
    category: "Editorial Design",
    description: "An anthology featuring experimental typography to match the rhythm of contemporary verse.",
    imageUrl: "https://picsum.photos/600/800?random=2",
    year: "2024",
    role: "Typesetter"
  },
  {
    id: '3',
    title: "Culinary Heritage",
    category: "Coffee Table Book",
    description: "Large format photography book layout with complex captioning systems and bilingual text.",
    imageUrl: "https://picsum.photos/600/800?random=3",
    year: "2023",
    role: "Editor & Designer"
  },
  {
    id: '4',
    title: "Urban Architecture",
    category: "Magazine",
    description: "Minimalist magazine spread design focusing on white space and structural alignment.",
    imageUrl: "https://picsum.photos/600/800?random=4",
    year: "2022",
    role: "Art Director"
  }
];

export const PAPERS: Paper[] = [
  {
    id: 'p1',
    title: "The Evolution of Serif Fonts in Digital Reading Environments",
    journal: "Journal of Digital Publishing",
    year: "2023",
    abstract: "This paper explores the legibility of serif typefaces on high-density displays compared to e-ink screens. Through a user study of 200 participants, we analyze reading speed and comprehension retention. The results suggest that modern hinting technologies have closed the gap between serif and sans-serif legibility on screens.",
    tags: ["Typography", "UX Research", "Digital Publishing"]
  },
  {
    id: 'p2',
    title: "Editorial Ethics in the Age of AI Generation",
    journal: "Publishing Quarterly",
    year: "2024",
    abstract: "As Large Language Models become prevalent in content creation, the role of the human editor shifts from corrector to curator. This essay argues for a new ethical framework in publishing that mandates transparency regarding AI assistance and prioritizes human oversight in factual verification.",
    tags: ["Ethics", "AI", "Future of Work"]
  },
  {
    id: 'p3',
    title: "Reimagining the Codex: Physicality in a Virtual World",
    journal: "Book Arts Review",
    year: "2022",
    abstract: "Despite the rise of ebooks, sales of physical hardcovers have stabilized. This paper investigates the psychological attachment to the book as an object, analyzing binding techniques, paper weight, and cover finishes that drive consumer purchasing decisions in the premium book market.",
    tags: ["Book Design", "Materiality", "Market Trends"]
  }
];

export const HOBBIES = [
  {
    title: "Film Photography",
    desc: "Capturing light and shadow on 35mm film.",
    image: "https://picsum.photos/800/600?random=10"
  },
  {
    title: "Calligraphy",
    desc: "Exploring the rhythm of ink on paper.",
    image: "https://picsum.photos/800/600?random=11"
  },
  {
    title: "Antique Book Collecting",
    desc: "Preserving history through first editions.",
    image: "https://picsum.photos/800/600?random=12"
  }
];