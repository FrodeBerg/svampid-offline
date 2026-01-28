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
import { findNearest, imageToTensor } from '@/tensorflow/TF';

/**
 * Simulates an analysis delay to mimic ML processing time
 */
const simulateProcessingDelay = (): Promise<void> => {
  const delay = 1500 + Math.random() * 1500; // 1.5-3 seconds
  return new Promise((resolve) => setTimeout(resolve, delay));
};

/**
 * Randomly selects a confidence level with weighted probability
 */
const getRandomConfidence = () => {
  const rand = Math.random();
  if (rand < 0.3) return 'Hög';
  if (rand < 0.7) return 'Medel';
  return 'Låg';
};

/**
 * Shuffles an array using Fisher-Yates algorithm
 */
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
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
export async function analyzeImage(imageFile: File): Promise<{ mushroom: Mushroom, confidence: "Hög" | "Medel" | "Låg" }[]> {
  // Simulate processing time
  // await simulateProcessingDelay();

  const imageElement = await loadImageFromFile(imageFile);
  const tensor = imageToTensor(imageElement);
  const selected = findNearest(Array.from(await tensor.data()));
  tensor.dispose();

  // Create results with simulated confidence levels
  // First result typically has higher confidence
  const results: { mushroom: Mushroom, confidence: "Hög" | "Medel" | "Låg" }[] = selected.map((mushroom, index) => {
    let confidence: "Hög" | "Medel" | "Låg";
    if (index === 0) {
      confidence = Math.random() < 0.6 ? 'Hög' : 'Medel';
    } else {
      confidence = getRandomConfidence();
    }
    return { mushroom, confidence };
  });

  // Sort by confidence (Hög first)
  const confidenceOrder: Record<"Hög" | "Medel" | "Låg", number> = {
    'Hög': 0,
    'Medel': 1,
    'Låg': 2,
  };

  return results.sort((a, b) => confidenceOrder[a.confidence] - confidenceOrder[b.confidence]);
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
