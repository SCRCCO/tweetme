export interface Topic {
  id: string;
  label: string;
  icon: string; // Lucide icon name or emoji
  promptContext: string;
}

export interface Source {
  title: string;
  url: string;
}

export interface GeneratedContent {
  text: string;
  hashtags: string[];
  sources?: Source[];
}

export type LoadingState = 'idle' | 'generating' | 'success' | 'error';