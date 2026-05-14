import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

import labels from '../assets/models/labels.json';
import { Prediction } from '../models/thangka';
import { getAllThangkas, getThangkaById } from './metadataService';

const MODEL_INPUT_SIZE = 224;
const LOW_CONFIDENCE_THRESHOLD = 0.65;

type ClassificationResult = {
  id: string;
  confidence: number;
};

export async function prepareImage(uri: string) {
  const resized = await manipulateAsync(
    uri,
    [{ resize: { width: MODEL_INPUT_SIZE, height: MODEL_INPUT_SIZE } }],
    { compress: 0.92, format: SaveFormat.JPEG },
  );

  return resized.uri;
}

function expoGoMockClassification(imageUri: string): ClassificationResult {
  const modelLabels = labels as string[];
  const hash = [...imageUri].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const id = modelLabels[hash % modelLabels.length] ?? getAllThangkas()[0]?.id ?? 'unknown';

  return {
    id,
    confidence: 0.72,
  };
}

export async function classifyThangka(imageUri: string, threshold = LOW_CONFIDENCE_THRESHOLD): Promise<Prediction> {
  const preparedUri = await prepareImage(imageUri);
  const result = expoGoMockClassification(preparedUri);
  const metadata = getThangkaById(result.id);

  return {
    id: result.id,
    label: metadata?.name ?? result.id,
    confidence: result.confidence,
    imageUri: preparedUri,
    createdAt: new Date().toISOString(),
    metadata,
    lowConfidence: result.confidence < threshold,
  };
}
