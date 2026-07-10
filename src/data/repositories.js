/**
 * repositories.js
 * Open-source / personal repos.
 * Shaped to mirror a future GET /api/repositories response
 * (field names intentionally mirror what the GitHub API returns,
 * so this can later be populated live with minimal mapping).
 */

export const repositories = [
  {
    id: "repo-01",
    name: "efficient-asr",
    description:
      "Structured pruning + INT8 quantization toolkit for transformer-based ASR models, optimized for on-device inference.",
    language: "Python",
    stars: 142,
    forks: 23,
    topics: ["speech-recognition", "model-compression", "pytorch", "onnx"],
    url: "https://github.com/kyrillos-nassief/efficient-asr",
    homepage: null,
    archived: false,
    image: null,
  },
  {
    id: "repo-02",
    name: "cs-arabic-asr",
    description:
      "Training and evaluation pipeline for code-switched Arabic–English speech recognition, with augmentation recipes and pretrained checkpoints.",
    language: "Python",
    stars: 98,
    forks: 17,
    topics: ["arabic-nlp", "code-switching", "speech", "huggingface"],
    url: "https://github.com/kyrillos-nassief/cs-arabic-asr",
    homepage: null,
    archived: false,
    image: null,
  },
  {
    id: "repo-03",
    name: "spectro-viz",
    description:
      "Lightweight browser-based spectrogram and waveform visualizer for inspecting audio datasets during preprocessing.",
    language: "JavaScript",
    stars: 64,
    forks: 9,
    topics: ["audio", "visualization", "data-tooling"],
    url: "https://github.com/kyrillos-nassief/spectro-viz",
    homepage: "https://spectro-viz.example.dev",
    archived: false,
    image: null,
  },
  {
    id: "repo-04",
    name: "diarization-bench",
    description:
      "Benchmark suite comparing self-supervised vs. supervised speaker embeddings across low-resource diarization datasets.",
    language: "Python",
    stars: 51,
    forks: 6,
    topics: ["speaker-diarization", "benchmark", "self-supervised-learning"],
    url: "https://github.com/kyrillos-nassief/diarization-bench",
    homepage: null,
    archived: false,
    image: null,
  },
  {
    id: "repo-05",
    name: "streaming-conformer",
    description:
      "Reference implementation of chunked-attention streaming Conformer variants for low-latency live captioning.",
    language: "Python",
    stars: 87,
    forks: 14,
    topics: ["conformer", "streaming", "real-time", "asr"],
    url: "https://github.com/kyrillos-nassief/streaming-conformer",
    homepage: null,
    archived: false,
    image: null,
  },
  {
    id: "repo-06",
    name: "voicecmd-tinyml",
    description:
      "Wake-word and command recognition models tuned for ARM Cortex-M microcontrollers, with TFLite Micro deployment scripts.",
    language: "C++",
    stars: 39,
    forks: 5,
    topics: ["tinyml", "embedded", "wake-word", "tflite"],
    url: "https://github.com/kyrillos-nassief/voicecmd-tinyml",
    homepage: null,
    archived: false,
    image: null,
  },
];
