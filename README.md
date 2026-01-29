# Wild Notes

An offline mushroom identification app for Android using edge AI.

## About

Wild Notes works completely offline, allowing you to identify mushrooms without an internet connection.

**Features:**
- Take or upload images for identification  
- Browse a library of common mushrooms  
- Fully offline  

---

## Technology Stack

- **Frontend:** React + TypeScript + Vite  
- **Styling:** Tailwind CSS + shadcn/ui  
- **Native:** Capacitor (Android)  
- **Offline support:** Service Worker + local data  

---

## Build and Run 

### Prerequisites

1. **Node.js** (v18+) and npm installed  
2. **Android Studio** installed with:  
   - Android SDK (API 30+)  
   - Emulator configured  
3. **Java JDK 17** (required by Android Studio)  

---

### Step-by-step

#### 1. Clone and install dependencies

```bash
git clone <YOUR_GIT_URL>
cd <PROJECT_FOLDER>

npm install
```

#### 2. Build website

```bash
npm run build
```

This creates a `dist/` with static files.


## Embedl Integration

The machine learning models are trained using the scripts in the `MML` folder.  

- `train.py` uses **PyTorch** to train the model and export it as an **ONNX** file.  
- **Embedl** is then used to convert the ONNX model to **TFLite** for edge deployment.  
- `build_all.py` automates the process, generating both the **TFLite model** and the corresponding **embeddings.json** file for offline use.

