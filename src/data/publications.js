/**
 * publications.js
 * Shaped to mirror a future GET /api/publications response.
 * Replace with real entries — fields are deliberately exhaustive
 * so the PublicationCard can render any subset gracefully.
 */

export const publications = [
  {
    id: "pub-01",
    type: "Conference Paper",
    status: "Published",
    title:
      "Noise-Robust Acoustic Modeling for Code-Switched Arabic–English Speech Recognition",
    venue: "Interspeech",
    year: 2025,
    authors: [
      "Kyrillos Maher Nassief",
      "A. Collaborator",
      "S. Collaborator",
    ],
    abstract:
      "We propose an acoustic modeling approach that improves recognition accuracy on code-switched Arabic–English speech under realistic noise conditions, combining self-supervised pretraining with targeted data augmentation.",
    tags: ["ASR", "Code-Switching", "Low-Resource", "Arabic NLP"],
    links: {
      pdf: "#",
      doi: "https://doi.org/10.0000/placeholder",
      code: "https://github.com/kyrillos-nassief/cs-arabic-asr",
    },
    image: null,
  },
  {
    id: "pub-02",
    type: "Workshop Paper",
    status: "Published",
    title: "Self-Supervised Speaker Representations for Low-Resource Diarization",
    venue: "ICASSP Workshop on Self-Supervised Learning for Speech",
    year: 2024,
    authors: ["Kyrillos Maher Nassief", "M. Collaborator"],
    abstract:
      "An evaluation of self-supervised embeddings for speaker diarization in settings with limited labeled audio, showing competitive performance against fully supervised baselines.",
    tags: ["Speaker Diarization", "Self-Supervised Learning"],
    links: {
      pdf: "#",
      doi: "https://doi.org/10.0000/placeholder-2",
      code: null,
    },
    image: null,
  },
  {
    id: "pub-03",
    type: "Preprint",
    status: "Under Review",
    title: "Efficient On-Device ASR via Structured Pruning and Quantization",
    venue: "arXiv",
    year: 2025,
    authors: ["Kyrillos Maher Nassief"],
    abstract:
      "We study the latency/accuracy trade-off of pruning and INT8 quantization on transformer-based ASR models, targeting real-time inference on mobile hardware.",
    tags: ["Model Compression", "Edge Deployment", "ASR"],
    links: {
      pdf: "https://arxiv.org/abs/0000.00000",
      doi: null,
      code: "https://github.com/kyrillos-nassief/efficient-asr",
    },
    image: null,
  },
  {
    id: "pub-04",
    type: "Thesis",
    status: "Published",
    title:
      "Multilingual End-to-End Speech Recognition for Low-Resource Dialects (BSc Thesis)",
    venue: "Faculty of Engineering",
    year: 2023,
    authors: ["Kyrillos Maher Nassief"],
    abstract:
      "An end-to-end exploration of multilingual ASR architectures applied to underrepresented Arabic dialects, with an emphasis on transfer learning from high-resource languages.",
    tags: ["Multilingual ASR", "Transfer Learning", "Dialectal Arabic"],
    links: {
      pdf: "#",
      doi: null,
      code: "https://github.com/kyrillos-nassief/multilingual-asr-thesis",
    },
    image: null,
  },
  {
    id: "pub-05",
    type: "Preprint",
    status: "Draft",
    title: "Streaming Conformer Variants for Real-Time Captioning",
    venue: "arXiv (in preparation)",
    year: 2026,
    authors: ["Kyrillos Maher Nassief", "R. Collaborator"],
    abstract:
      "Comparing streaming-friendly Conformer variants for sub-300ms latency live captioning, with a focus on accuracy degradation under chunked attention.",
    tags: ["Streaming ASR", "Conformer", "Live Captioning"],
    links: {
      pdf: null,
      doi: null,
      code: null,
    },
    image: null,
  },
];

export const publicationStatusMeta = {
  Published: { tone: "signal" },
  "Under Review": { tone: "cyan" },
  Draft: { tone: "dim" },
};
