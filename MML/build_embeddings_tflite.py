import argparse
import json
import os
from typing import Dict, List

import numpy as np
from PIL import Image

try:
    from tflite_runtime.interpreter import Interpreter
except Exception:  # pragma: no cover
    try:
        from tensorflow.lite import Interpreter  # type: ignore
    except Exception as e:  # pragma: no cover
        raise RuntimeError(
            "Missing TFLite runtime. Install tflite-runtime or tensorflow."
        ) from e


MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)


def preprocess(path: str, size: int = 224) -> np.ndarray:
    img = Image.open(path).convert("RGB")
    img = img.resize((size, size))
    arr = np.asarray(img).astype(np.float32) / 255.0
    arr = (arr - MEAN) / STD
    arr = np.transpose(arr, (2, 0, 1))  # HWC -> CHW
    arr = np.expand_dims(arr, axis=0)  # NCHW
    return arr


def l2_normalize(vec: np.ndarray) -> np.ndarray:
    norm = np.linalg.norm(vec) or 1.0
    return vec / norm


def build_embeddings(
    interpreter: Interpreter,
    data_dir: str,
    images_per_class: int,
    img_size: int,
) -> Dict[str, List[float]]:
    input_details = interpreter.get_input_details()[0]
    output_details = interpreter.get_output_details()[0]

    embeddings: Dict[str, List[float]] = {}

    for class_name in sorted(os.listdir(data_dir)):
        class_path = os.path.join(data_dir, class_name)
        if not os.path.isdir(class_path):
            continue

        image_files = [
            f
            for f in os.listdir(class_path)
            if f.lower().endswith((".jpg", ".jpeg", ".png"))
        ][:images_per_class]

        vectors = []
        for img_name in image_files:
            img_path = os.path.join(class_path, img_name)
            x = preprocess(img_path, img_size)
            interpreter.set_tensor(input_details["index"], x.astype(np.float32))
            interpreter.invoke()
            emb = interpreter.get_tensor(output_details["index"])[0]
            vectors.append(emb)

        if not vectors:
            continue

        mean_vec = np.mean(vectors, axis=0)
        mean_vec = l2_normalize(mean_vec)
        embeddings[class_name] = [round(float(x), 4) for x in mean_vec]

    return embeddings


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--tflite",
        default="../src/tensorflow/embedding_model.tflite",
        help="Path to TFLite model",
    )
    parser.add_argument(
        "--data-dir",
        default="swamps",
        help="Folder with class subfolders",
    )
    parser.add_argument(
        "--out",
        default="../src/tensorflow/embeddings.json",
        help="Output embeddings.json path",
    )
    parser.add_argument(
        "--images-per-class",
        type=int,
        default=3,
        help="Number of images per class",
    )
    parser.add_argument(
        "--img-size",
        type=int,
        default=224,
        help="Resize target (square)",
    )
    args = parser.parse_args()

    tflite_path = os.path.normpath(os.path.join(os.path.dirname(__file__), args.tflite))
    data_dir = os.path.normpath(os.path.join(os.path.dirname(__file__), args.data_dir))
    out_path = os.path.normpath(os.path.join(os.path.dirname(__file__), args.out))

    if not os.path.exists(tflite_path):
        raise FileNotFoundError(f"TFLite model not found: {tflite_path}")
    if not os.path.exists(data_dir):
        raise FileNotFoundError(f"Data dir not found: {data_dir}")

    interpreter = Interpreter(model_path=tflite_path)
    interpreter.allocate_tensors()

    embeddings = build_embeddings(
        interpreter=interpreter,
        data_dir=data_dir,
        images_per_class=args.images_per_class,
        img_size=args.img_size,
    )

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w") as f:
        json.dump(embeddings, f, separators=(",", ":"))

    print(f"✅ embeddings.json saved: {out_path}")
    print(f"🍄 Classes embedded: {len(embeddings)}")


if __name__ == "__main__":
    main()
