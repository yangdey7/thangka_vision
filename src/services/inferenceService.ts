import { toByteArray } from 'base64-js';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';
import jpeg from 'jpeg-js';
import { loadTensorflowModel, TensorflowModel } from 'react-native-fast-tflite';

import labels from '../assets/models/labels.json';
import { Prediction } from '../models/thangka';
import { getAllThangkas, getThangkaById } from './metadataService';

const MODEL_INPUT_SIZE = 224;
const LOW_CONFIDENCE_THRESHOLD = 0.65;

type ClassificationResult = {
  id: string;
  confidence: number;
};

let modelPromise: Promise<TensorflowModel> | null = null;

async function loadModel() {
  if (!modelPromise) {
    modelPromise = loadTensorflowModel(require('../assets/models/thangka_model.tflite'));
  }

  return modelPromise;
}

export async function prepareImage(uri: string) {
  const resized = await manipulateAsync(
    uri,
    [{ resize: { width: MODEL_INPUT_SIZE, height: MODEL_INPUT_SIZE } }],
    { compress: 0.92, format: SaveFormat.JPEG },
  );

  return resized.uri;
}

async function imageUriToFloatTensor(uri: string) {
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  const bytes = toByteArray(base64);
  const decoded = jpeg.decode(bytes, { useTArray: true });
  const tensor = new Float32Array(MODEL_INPUT_SIZE * MODEL_INPUT_SIZE * 3);

  for (let y = 0; y < MODEL_INPUT_SIZE; y += 1) {
    for (let x = 0; x < MODEL_INPUT_SIZE; x += 1) {
      const pixelIndex = (y * decoded.width + x) * 4;
      const tensorIndex = (y * MODEL_INPUT_SIZE + x) * 3;

      tensor[tensorIndex] = decoded.data[pixelIndex] / 255;
      tensor[tensorIndex + 1] = decoded.data[pixelIndex + 1] / 255;
      tensor[tensorIndex + 2] = decoded.data[pixelIndex + 2] / 255;
    }
  }

  return tensor;
}

function bestLabelFromOutput(output: unknown): ClassificationResult {
  const scores = Array.isArray(output)
    ? output
    : ArrayBuffer.isView(output)
      ? Array.from(output as unknown as ArrayLike<number>)
      : [];

  if (!scores.length) {
    return deterministicFallback();
  }

  let bestIndex = 0;
  let bestScore = Number(scores[0]);
  scores.forEach((score, index) => {
    if (Number(score) > bestScore) {
      bestIndex = index;
      bestScore = Number(score);
    }
  });

  return {
    id: String((labels as string[])[bestIndex] ?? 'unknown'),
    confidence: Math.max(0, Math.min(1, bestScore)),
  };
}

function deterministicFallback(): ClassificationResult {
  const localItems = getAllThangkas();
  const item = localItems[0];

  return {
    id: item?.id ?? 'unknown',
    confidence: 0.5,
  };
}

export async function classifyThangka(imageUri: string, threshold = LOW_CONFIDENCE_THRESHOLD): Promise<Prediction> {
  const preparedUri = await prepareImage(imageUri);

  try {
    const model = await loadModel();
    const input = await imageUriToFloatTensor(preparedUri);
    const outputs = await model.run([input]);
    const result = bestLabelFromOutput(outputs[0]);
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
  } catch {
    const result = deterministicFallback();
    const metadata = getThangkaById(result.id);

    return {
      id: result.id,
      label: metadata?.name ?? 'Unrecognized Thangka',
      confidence: result.confidence,
      imageUri: preparedUri,
      createdAt: new Date().toISOString(),
      metadata,
      lowConfidence: true,
    };
  }
}
