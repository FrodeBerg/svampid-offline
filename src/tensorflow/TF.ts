import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-cpu';
import * as tflite from '@tensorflow/tfjs-tflite/dist/tf-tflite.fesm.js';
import modelUrl from './embedding_model.tflite?url';

await tf.setBackend('cpu');
await tf.ready();

tflite.setWasmPath('/tflite-wasm/');

const model = await tflite.loadTFLiteModel(modelUrl);

export function imageToTensor(imageElement: HTMLImageElement) {
  return tf.tidy(() => {
    let tensor = tf.browser.fromPixels(imageElement);
    tensor = tf.image.resizeBilinear(tensor, [224, 224]);
    tensor = tf.div(tensor, 255.0);
    const mean = tf.tensor1d([0.485, 0.456, 0.406]);
    const std = tf.tensor1d([0.229, 0.224, 0.225]);
    tensor = tf.sub(tensor, mean);
    tensor = tf.div(tensor, std);
    tensor = tf.expandDims(tensor, 0); 
    tensor = tf.transpose(tensor, [0, 3, 1, 2]);
    return tensor;
  });
}

export async function imageToEmbedding(imageElement: HTMLImageElement) {
  const tensor = imageToTensor(imageElement);
  const outputTensor = model.predict(tensor) as tf.Tensor; // TFLite output
  const embedding = Array.from(await outputTensor.data()); // convert to JS array
  tensor.dispose();
  outputTensor.dispose();
  return embedding;
}
