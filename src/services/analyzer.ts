/**
 * Mushroom Analysis Service
 * 
 * This module handles image analysis for mushroom identification.
 * Currently uses randomized results for demonstration purposes.
 * 
 * EMBEDL INTEGRATION POINT:
 * Replace the `analyzeImage` function with actual ML model inference.
 * The function signature should remain the same for seamless integration.
 */

import { Mushroom, mushrooms,  } from '@/data/mushrooms';
import { imageToEmbedding } from '@/tensorflow/TF';

/**
 * Simulates an analysis delay to mimic ML processing time
 */
const simulateProcessingDelay = (): Promise<void> => {
  const delay = 1500 + Math.random() * 1500; // 1.5-3 seconds
  return new Promise((resolve) => setTimeout(resolve, delay));
};

export type AnalysisResult = {
  mushroom: Mushroom;
  probability: number; // 0..1, relative to candidate set
};

/**
 * Analyzes an uploaded mushroom image and returns possible matches.
 * 
 * EMBEDL INTEGRATION:
 * Replace this function body with actual ML inference:
 * 
 * ```typescript
 * export async function analyzeImage(imageFile: File): Promise<AnalysisResult[]> {
 *   // 1. Preprocess image for model input
 *   const imageData = await preprocessImage(imageFile);
 *   
 *   // 2. Run Embedl model inference
 *   const predictions = await embedlModel.predict(imageData);
 *   
 *   // 3. Map predictions to mushroom data
 *   return predictions.map(pred => ({
 *     mushroom: mushrooms.find(m => m.id === pred.classId),
 *     confidence: mapScoreToConfidence(pred.score)
 *   }));
 * }
 * ```
 * 
 * @param imageFile - The uploaded image file
 * @returns Promise<{ mushroom: Mushroom, confidence: "Hög" | "Medel" | "Låg" }[]> - Array of 2-3 possible mushroom matches
 */
export async function analyzeImage(imageFile: File): Promise<AnalysisResult[]> {
  // Simulate processing time
  // await simulateProcessingDelay();

  const imageElement = await loadImageFromFile(imageFile);
  const embedding = await imageToEmbedding(imageElement);
  const selected = findNearestMushrooms(embedding);

  return selected;
}

function findNearestMushrooms(embedding: number[]): AnalysisResult[] {
  const query = normalizeVector(embedding);
  const scored = mushrooms.map((mushroom) => ({
    mushroom,
    similarity: cosineSimilarity(query, normalizeVector(mushroom.embedding))
  }));

  const temperature = 10; // sharpen distribution
  const scores = scored.map((item) => Math.exp(item.similarity * temperature));
  const sum = scores.reduce((acc, v) => acc + v, 0) || 1;

  return scored
    .map((item, index) => ({
      mushroom: item.mushroom,
      probability: scores[index] / sum
    }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 10);
}

function normalizeVector(vec: number[]) {
  let sum = 0;
  for (let i = 0; i < vec.length; i++) {
    const v = vec[i];
    if (!Number.isFinite(v)) continue;
    sum += v * v;
  }
  const norm = Math.sqrt(sum) || 1;
  return vec.map((v) => (Number.isFinite(v) ? v / norm : 0));
}

function cosineSimilarity(a: number[], b: number[]) {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
  }
  return dot;
}

async function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

/**
 * Validates that the file is a supported image format
 */
export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
  return validTypes.includes(file.type);
}

/**
 * Creates a preview URL for the uploaded image
 */
export function createImagePreview(file: File): string {
  return URL.createObjectURL(file);
}

/**
 * Cleans up the image preview URL to prevent memory leaks
 */
export function revokeImagePreview(url: string): void {
  URL.revokeObjectURL(url);
}
