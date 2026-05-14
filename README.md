# ThangkaVision

ThangkaVision is an offline-first React Native mobile app for recognizing Bhutanese and Tibetan Thangka images and showing beginner-friendly educational context.

## Features

- Camera scanning with `react-native-vision-camera`
- Gallery upload with `react-native-image-picker`
- On-device TensorFlow Lite integration via `react-native-fast-tflite`
- Local metadata for descriptions, symbolism, history, figure, tradition, and region
- Learning section, searchable glossary, favorites, scan history, dark mode, and Dzongkha localization placeholders
- Zustand + MMKV persistence for fast offline state

## Project Structure

```text
src/
  assets/
    metadata/thangkas.json
    models/labels.json
    models/thangka_model.tflite
  components/
  data/
  hooks/
  models/
  navigation/
  screens/
  services/
  store/
  theme/
```

## Install

```bash
npm install
npm run prebuild
```

The app uses native modules and should be run with a dev client or native build, not Expo Go.

```bash
npm run android
npm run ios
```

## Convert `.h5` to `.tflite`

Use the same TensorFlow version family used to train or validate the model when possible.

```python
import tensorflow as tf

h5_path = "model/thangka_classifier.h5"
tflite_path = "src/assets/models/thangka_model.tflite"

model = tf.keras.models.load_model(h5_path)

converter = tf.lite.TFLiteConverter.from_keras_model(model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]

# Optional float16 optimization for smaller mobile builds.
converter.target_spec.supported_types = [tf.float16]

tflite_model = converter.convert()

with open(tflite_path, "wb") as f:
    f.write(tflite_model)
```

Keep `src/assets/models/labels.json` in the exact order of the model output tensor.

## Native Dependency Checklist

Before implementation testing on Android and iOS:

- Run `npm run prebuild` after installing dependencies.
- Confirm `android.permission.CAMERA` and iOS `NSCameraUsageDescription` are present after prebuild.
- Confirm `react-native-vision-camera`, `react-native-mmkv`, `react-native-reanimated`, and `react-native-fast-tflite` are linked in the generated native projects.
- For iOS, run `npx pod-install ios` if CocoaPods does not run automatically.
- Use a real device for camera and performance testing.
- Replace the placeholder `src/assets/models/thangka_model.tflite` with the converted model.

## Inference Notes

`src/services/inferenceService.ts` resizes input images to `224 x 224`, decodes the generated JPEG locally, normalizes RGB values to `0..1`, loads the TensorFlow Lite model, and calls `model.run`.

For higher camera throughput, a VisionCamera frame processor can replace the JavaScript JPEG decode path later. The current path is simpler and works for scan/upload classification flows.

## Validation

```bash
npm run typecheck
```

For production release, also verify:

- Android debug and release builds
- iOS simulator and physical device builds
- Camera permission denial and recovery
- Low-confidence predictions
- Offline launch with no network
- Memory use during repeated scans
