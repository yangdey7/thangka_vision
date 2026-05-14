export type Locale = 'en' | 'dz';

export type ThangkaMetadata = {
  id: string;
  name: string;
  description: string;
  symbolism: string;
  historical_context: string;
  associated_deity: string;
  tradition: string;
  region?: string;
  keywords: string[];
  dzongkha_placeholder?: string;
};

export type Prediction = {
  id: string;
  label: string;
  confidence: number;
  imageUri: string;
  createdAt: string;
  metadata?: ThangkaMetadata;
  lowConfidence: boolean;
};

export type LearningArticle = {
  id: string;
  title: string;
  summary: string;
  body: string;
  keywords: string[];
};

export type ModelStatus = 'missing' | 'loading' | 'ready' | 'error';
