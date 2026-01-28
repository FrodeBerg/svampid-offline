import os
import json
import numpy as np
from PIL import Image
import onnxruntime as ort
from torchvision import transforms

# =========================
# CONFIG
# =========================
MODEL_PATH = "svampid-offline/src/tensorflow"
DATA_DIR = "swamps"
IMG_SIZE = (224, 224)
IMAGES_PER_CLASS = 3   # 1–3 images per mushroom

# =========================
# LOAD ONNX MODEL
# =========================
print("🔌 Loading ONNX model...")
session = ort.InferenceSession(
    MODEL_PATH,
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

# =========================
# PREPROCESS (MUST match training!)
# =========================
transform = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    )
])

# =========================
# IMAGE → EMBEDDING
# =========================
def embed_image(path):
    img = Image.open(path).convert("RGB")
    img = transform(img).unsqueeze(0).numpy()  # (1,3,224,224)

    emb = session.run([output_name], {input_name: img})[0][0]
    return emb  # (128,)

# =========================
# BUILD CLASS EMBEDDINGS
# =========================
print("🧠 Building embeddings...")
embeddings = {}

for class_name in sorted(os.listdir(DATA_DIR)):
    class_path = os.path.join(DATA_DIR, class_name)

    if not os.path.isdir(class_path):
        continue

    image_files = [
        f for f in os.listdir(class_path)
        if f.lower().endswith((".jpg", ".jpeg", ".png"))
    ]

    vectors = []
    for img_name in image_files[:IMAGES_PER_CLASS]:
        img_path = os.path.join(class_path, img_name)
        vec = embed_image(img_path)
        vectors.append(vec)

    if not vectors:
        continue

    mean_vec = np.mean(vectors, axis=0)
    mean_vec = mean_vec / np.linalg.norm(mean_vec)  # L2 normalize

    embeddings[class_name] = mean_vec.tolist()

# =========================
# SAVE (compact JSON)
# =========================
for k in embeddings:
    embeddings[k] = [round(x, 4) for x in embeddings[k]]

with open("embeddings.json", "w") as f:
    json.dump(embeddings, f, separators=(",", ":"))

print("✅ embeddings.json saved!")
print(f"🍄 Classes embedded: {len(embeddings)}")
