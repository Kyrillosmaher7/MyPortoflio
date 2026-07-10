/**
 * productionProjects.js
 * Real-world / industrial / "in production" work.
 * Shaped to mirror a future GET /api/projects?type=production response.
 */

export const productionProjects = [
  {
    id: "prod-01",
    title: "Real-Time Call Center Transcription Engine",
    organization: "Confidential Client (Fintech)",
    period: "2024 — Present",
    summary:
      "Production streaming ASR pipeline transcribing live customer support calls in Arabic and English with sub-second latency, feeding downstream sentiment and QA models.",
    role: "Lead Speech ML Engineer",
    impact: [
      "Reduced word error rate by 18% relative on noisy call audio",
      "Cut end-to-end transcription latency to under 400ms",
      "Deployed across 3 regional contact centers",
    ],
    stack: ["PyTorch", "NVIDIA NeMo", "Triton Inference Server", "Kubernetes", "gRPC"],
    links: {
      caseStudy: "#",
      demo: null,
    },
    image: null,
    confidential: true,
  },
  {
    id: "prod-02",
    title: "On-Device Voice Command Recognizer",
    organization: "IoT Hardware Partner",
    period: "2023 — 2024",
    summary:
      "Wake-word and short-command recognition model compressed to run fully on-device on ARM Cortex-M microcontrollers for a smart-home product line.",
    role: "ML Engineer (Speech)",
    impact: [
      "Model footprint reduced to under 250KB via quantization",
      "98.2% wake-word detection accuracy in shipped firmware",
      "Shipped in a consumer hardware product, units sold at retail",
    ],
    stack: ["TensorFlow Lite Micro", "C++", "Quantization-Aware Training"],
    links: {
      caseStudy: "#",
      demo: null,
    },
    image: null,
    confidential: false,
  },
  {
    id: "prod-03",
    title: "Live Captioning Service for University Lectures",
    organization: "University Accessibility Initiative",
    period: "2022 — 2023",
    summary:
      "Deployed a streaming captioning system for live lecture halls to support deaf and hard-of-hearing students, integrating domain adaptation for academic vocabulary.",
    role: "Contributor / Research Engineer",
    impact: [
      "Used in 40+ live lecture sessions per semester",
      "Domain-adapted vocabulary improved technical-term WER by 22%",
    ],
    stack: ["ESPnet", "WebRTC", "FastAPI", "Python"],
    links: {
      caseStudy: "#",
      demo: null,
    },
    image: null,
    confidential: false,
  },
];
