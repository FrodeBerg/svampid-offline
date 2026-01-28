# SvampID (Offline)

En offline-baserad svampidentifieringsapp för Android, byggd med React + Capacitor.

## 🍄 Om Appen

SvampID är en 100% offline Android-app som hjälper dig identifiera svenska svampar. Appen kräver ingen internetanslutning och fungerar helt lokalt på din enhet.

**Funktioner:**
- Ladda upp bilder för svampidentifiering (simulerad)
- Svampbibliotek med 5 vanliga svenska svampar
- Tydliga varningar för giftiga svampar
- Svenskt gränssnitt

## 🛠 Teknisk Stack

- **Frontend:** React + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **Native:** Capacitor (Android)
- **Offline:** Service Worker + lokal data

## 📱 Bygga och Köra på Android

### Förutsättningar

1. **Node.js** (v18+) och npm installerat
2. **Android Studio** installerat med:
   - Android SDK (API 30+)
   - Android Emulator konfigurerad
3. **Java JDK 17** (krävs av Android Studio)

### Steg-för-steg

#### 1. Klona och installera

```bash
# Klona projektet (eller exportera från Lovable till GitHub)
git clone <YOUR_GIT_URL>
cd <PROJECT_FOLDER>

# Installera dependencies
npm install
```

#### 2. Bygg webbappen

```bash
npm run build
```

Detta skapar `dist/` mappen med statiska filer.

#### 3. Lägg till Android-plattform

```bash
# Initiera Capacitor (om inte redan gjort)
npx cap init SvampIDOffline se.embedl.svampid --web-dir dist

# Lägg till Android
npx cap add android
```

#### 4. Synka och kopiera assets

```bash
# Kopiera webbbygget till Android
npx cap copy android

# Synka plugins och dependencies
npx cap sync android
```

#### 5. Öppna i Android Studio

```bash
npx cap open android
```

#### 6. Kör på Emulator

I Android Studio:
1. Välj en emulator (API 30+ rekommenderas)
2. Klicka **Run** (▶️) eller tryck `Shift+F10`
3. Vänta på att appen startar

### Snabbkommando (efter första setup)

```bash
npm run build && npx cap copy android && npx cap open android
```

## 🔄 Utveckling med Hot Reload

För utveckling med live-uppdateringar, ändra `capacitor.config.ts`:

```typescript
const config: CapacitorConfig = {
  // ... existing config
  server: {
    url: 'http://YOUR_LOCAL_IP:8080',
    cleartext: true,
  },
};
```

Kör sedan:
```bash
npm run dev
npx cap run android
```

**OBS:** Ta bort `server`-konfigurationen för produktionsbyggen!

## 📂 Projektstruktur

```
├── android/              # Android-projekt (genereras av Capacitor)
├── src/
│   ├── assets/          # Lokala svampbilder
│   ├── components/      # React-komponenter
│   ├── data/            # Statisk svampdata (JSON)
│   ├── pages/           # Sidor (Home, Upload, Library, Detail)
│   └── services/        # Analyslogik (placeholder för Embedl)
├── capacitor.config.ts  # Capacitor-konfiguration
└── vite.config.ts       # Vite build-konfiguration
```

## 🔌 Embedl Integration (Framtida)

Analyslogiken finns i `src/services/analyzer.ts`. Funktionen `analyzeImage()` är förberedd för Embedl-integration:

```typescript
// Ersätt denna funktion med Embedl ML-inferens
export async function analyzeImage(imageFile: File): Promise<AnalysisResult[]> {
  // TODO: Integrera Embedl modell här
}
```

## ✅ Offline-validering

Appen fungerar helt offline:
- ✅ Ingen nätverksåtkomst krävs
- ✅ Alla bilder bundlade lokalt
- ✅ Service Worker för cache
- ✅ Fungerar i flygplansläge

**Testa:** Aktivera flygplansläge på emulatorn och verifiera att appen fungerar.

## 🐛 Felsökning

### "SDK location not found"
Skapa `android/local.properties`:
```
sdk.dir=/Users/YOUR_USER/Library/Android/sdk
```

### Bilduppladdning fungerar inte
Kontrollera att emulatorn har bilder i galleriet. Dra och släpp en bild till emulatorn för att lägga till.

### Appen startar inte
```bash
npx cap sync android
```

## 📄 Licens

Hackathon-projekt för Embedl. Endast demo-syfte.
