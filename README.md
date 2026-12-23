# ThangkaVision

ThangkaVision is a mobile guide to Bhutanese and Tibetan thangka paintings. Explore 20 figures in the glossary and learn how artists use color, posture, gestures, and objects to convey meaning.

> [!IMPORTANT]
> **Image recognition is simulated.** Every scan displays **72% confidence**. Both Expo Go and native builds choose a sample result based on the image’s file path. You can test the full workflow, but the result cannot identify the figure in your photo.

## Explore the app

- Open **Learn** to read five short articles on thangka art, Buddhist symbolism, and cultural preservation. Search the glossary by name, symbol, tradition, or region. Try `Chenrezig` to find Avalokitesvara.
- Choose **Scan Thangka** to take a photo or **Upload Image** to select one from your library. The sample result includes a description, symbolism, historical context, and regional traditions.
- Revisit the last 50 results in **History** or save individual entries to **Favorites**. Clearing history keeps your favorites.
- Switch between standard and strict confidence thresholds in **Settings**. The Dzongkha switch saves a preference, while the interface remains in English.

The app processes photos on the device and stores results and preferences locally. The articles and glossary work offline. No backend or API key is required.

## Getting started

The project uses **Expo SDK 51**, **React Native 0.74.5**, and **TypeScript**. Install Git and Node.js 18 or later with npm.

```sh
git clone https://github.com/yangdey7/thangka_recognition_system.git
cd thangka_recognition_system
npm ci
```

### Run with Expo Go

Use an Expo Go client that supports SDK 51. If your client reports an incompatible SDK, use a [native development build](#native-development-builds).

```sh
npm start -- --go
```

Connect your phone and computer to the same network, then scan the QR code printed by Metro. The `--go` flag selects Expo Go explicitly because the project also includes `expo-dev-client`.

### Native development builds

Choose the command for your target platform. Use a physical device to test the camera.

| Platform | Local setup | Command |
| --- | --- | --- |
| Android | Android Studio, Android SDK 34, and an emulator or connected device. The [Android project](android/) is included. | `npm run android` |
| iOS | macOS, Xcode, and CocoaPods. Generate the iOS project once with `npm run prebuild -- --platform ios`. | `npm run ios` |

Once the development build is installed, run `npm run start:dev-client` to restart Metro on port `8081`.

## Verify your setup

Run `npm run typecheck` to check the TypeScript source. Then try this short walkthrough on a device.

1. Open **Upload Image → Open Gallery**, grant photo access, and select an image. The result should show **72% confidence**.
2. Tap **Save Favorite**, then open **History** and tap **Clear History**. The saved result should still appear in **Favorites**.
3. In **Settings**, turn on **Low-confidence threshold** to raise it from **65%** to **80%**. Take a new photo with **Scan Thangka**. The result should now show a low-confidence warning.

## Where to make changes

| Area | Source |
| --- | --- |
| Articles and glossary | [Learning articles](src/data/learningContent.ts), [figure records](src/assets/metadata/thangkas.json), and [search logic](src/services/metadataService.ts) |
| Screens and navigation | [App screens](src/screens/), [shared components](src/components/), and [React Navigation routes](src/navigation/AppNavigator.tsx) |
| Image handling | [Expo Camera](src/screens/CameraScanScreen.tsx), [Expo Image Picker](src/screens/UploadImageScreen.tsx), and [image preparation and classification](src/services/inferenceService.ts) |
| Local storage | [Zustand store](src/store/appStore.ts) and [AsyncStorage adapter](src/services/storage.ts) |

## Connecting a TensorFlow Lite model

The demo runs without a model. [Metro](metro.config.js) recognizes `.tflite` assets. The [inference service](src/services/inferenceService.ts) resizes each photo to a 224 × 224 JPEG and passes its URI to `expoGoMockClassification`.

1. With Git LFS installed, run `git lfs pull --include="src/assets/models/thangka_model.tflite"` to fetch the tracked model if it is missing or contains only a pointer.
2. Check that [`labels.json`](src/assets/models/labels.json) follows the model’s output order. Each label must match an `id` in [`thangkas.json`](src/assets/metadata/thangkas.json) exactly.
3. Replace the mock call with `react-native-fast-tflite` inference in a native build. Match the model’s input dimensions, data type, and normalization, then map the output scores to the ordered labels.
4. Test with labeled images on a physical device before using the results for identification.

<details>
<summary>Convert your own Keras model to TensorFlow Lite</summary>

If you have a trained `thangka_classifier.h5`, run this example alongside it in a Python environment with TensorFlow installed. It writes a separate file so you can validate the converted model before replacing the app asset.

```python
from pathlib import Path

import tensorflow as tf

model = tf.keras.models.load_model("thangka_classifier.h5", compile=False)
converter = tf.lite.TFLiteConverter.from_keras_model(model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]
converter.target_spec.supported_types = [tf.float16]
Path("thangka_model.tflite").write_bytes(converter.convert())
```

After validation, place the file in [`src/assets/models/`](src/assets/models/) and check the label order against the new model.

</details>
