export enum ViewState {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  PORTFOLIO = 'PORTFOLIO',
  WRITING = 'WRITING',
  HOBBIES = 'HOBBIES'
}

export interface BookProject {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  year: string;
  role: string;
}

export interface Paper {
  id: string;
  title: string;
  journal: string;
  year: string;
  abstract: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}