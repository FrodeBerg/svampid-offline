import onnxruntime as ort
import numpy as np
from PIL import Image
from torchvision import transforms
import os

# -------------------------
# CONFIG
# -------------------------
MODEL_PATH = "output/embedding_model.onnx"
IMG_SIZE = (224, 224)

# -------------------------
# Preprocessing (MUST match training)
# -------------------------
transform = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    )
])

def load_image(path):
    img = Image.open(path).convert("RGB")
    img = transform(img).unsqueeze(0)  # (1,3,224,224)
    return img.numpy()

# -------------------------
# Load ONNX model
# -------------------------
session = ort.InferenceSession(
    MODEL_PATH,
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

def embed(image_path):
    x = load_image(image_path)
    emb = session.run([output_name], {input_name: x})[0]
    return emb[0]  # (128,)

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# -------------------------
# TEST
# -------------------------
img1 = "swamps/bay_bolete/0.png"
img2 = "swamps/bay_bolete/1.png"   # same class
img3 = "swamps/chanterelle/0.png"   # different class
img4 = "swamps/destroying_angel/0.png"
img5 = "swamps/false_morel/0.png"  
img6 = "swamps/fly_agaric/0.png"
img7 = "swamps/oyster_mushroom/0.png"
img8 = "swamps/penny_bun/0.png"

e1 = embed(img1)
e2 = embed(img2)
e3 = embed(img3)
e4 = embed(img4)
e5 = embed(img5)
e6 = embed(img6)
e7 = embed(img7)
e8 = embed(img8)

print("Same mushroom similarity:", cosine_similarity(e1, e2))
print("Different mushroom similarity:", cosine_similarity(e1, e3))
print("e1 vs e4 similarity:", cosine_similarity(e1, e4))
print("e1 vs e5 similarity:", cosine_similarity(e1, e5))
print("e1 vs e6 similarity:", cosine_similarity(e1, e6))
print("e1 vs e7 similarity:", cosine_similarity(e1, e7))
print("e1 vs e8 similarity:", cosine_similarity(e1, e8))



