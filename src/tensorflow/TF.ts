import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-cpu';
import * as tflite from '@tensorflow/tfjs-tflite/dist/tf-tflite.fesm.js';
import modelUrl from './embedding_model.tflite?url';
import embeddingsUrl from './embeddings.json?url';

await tf.setBackend('cpu');
await tf.ready();

// Point TFLite WASM loader to local artifacts for offline use.
tflite.setWasmPath('/tflite-wasm/');

// Load TFLite model
const model = await tflite.loadTFLiteModel(modelUrl);

// Load embeddings library
const response = await fetch(embeddingsUrl);
const libraryEmbeddings = await response.json(); // Accepts array or { key: embedding } map

  // Convert an HTML image to tensor
export function imageToTensor(imageElement: HTMLImageElement) {
  return tf.tidy(() => {
    // 1. Läs in bild [H, W, 3] (int32)
    let tensor = tf.browser.fromPixels(imageElement);

    // 2. Resize till 224x224 (blir float32 automatiskt)
    tensor = tf.image.resizeBilinear(tensor, [224, 224]); 

    // 3. Normalisera 0-1 (Dela med 255)
    // Vi använder tf.div() istället för .div() för att slippa TS-fel
    tensor = tf.div(tensor, 255.0);

    // ---------------------------------------------------------
    // VIKTIGT: Matcha PyTorch transforms.Normalize()
    // PyTorch: transforms.Normalize(mean=[0.485, ...], std=[0.229, ...])
    // Formel: (bild - mean) / std
    // ---------------------------------------------------------

    const mean = tf.tensor1d([0.485, 0.456, 0.406]);
    const std = tf.tensor1d([0.229, 0.224, 0.225]);

    // Subtrahera medelvärde
    tensor = tf.sub(tensor, mean);

    // Dela med standardavvikelse
    tensor = tf.div(tensor, std);

    // 4. Lägg till batch-dimension [1, 224, 224, 3]
    tensor = tf.expandDims(tensor, 0); 

    return tensor;
  });
}

// Compute Euclidean distance
function euclideanDistance(a: number[], b: number[]) {
  return Math.sqrt(a.reduce((sum, val, i) => sum + (val - b[i]) ** 2, 0));
}

// Find nearest embeddings
export function findNearest(embedding: number[]) {
  const items = Array.isArray(libraryEmbeddings)
    ? libraryEmbeddings
    : Object.entries(libraryEmbeddings).map(([name, emb]) => ({
        name,
        embedding: emb
      }));

  return items
    .map((item: { name: string; embedding: number[] }) => ({
      name: item.name,
      distance: euclideanDistance(embedding, item.embedding)
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3); // top 3
}

// Run model on image and get nearest matches
async function identifyImage(imageElement: HTMLImageElement) {
  const tensor = imageToTensor(imageElement);
  const outputTensor = model.predict(tensor) as tf.Tensor; // TFLite output
  const embedding = Array.from(await outputTensor.data()); // convert to JS array
  tensor.dispose();
  outputTensor.dispose();

  const nearest = findNearest(embedding);
  console.log('Top matches:', nearest);
  return nearest;
}
