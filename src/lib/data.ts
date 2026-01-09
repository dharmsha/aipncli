export interface AI {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  link: string;
  type: 'external' | 'internal';
  category?: 'chat' | 'image' | 'code' | 'search' | 'video' | 'writing' | 'multimodal';
  popularity?: number;
  freeTier?: boolean;
  tags?: string[];
}

export const aiData: AI[] = [
  {
    id: 1,
    name: "Pencil ChatGPT",
    description: "The gold standard in conversational AI. Excellent for brainstorming, coding complex logic, and drafting high-quality content.",
    icon: "🤖",
    color: "bg-gradient-to-br from-green-500/10 via-emerald-400/5 to-teal-500/5",
    link: "https://chat.openai.com/",
    type: "external",
    category: "chat",
    popularity: 5,
    freeTier: true,
    tags: ["LLM", "Coding", "Assistant"]
  },
  {
     id: 2, 

    name: "Pencil Sketchfab",

    description: "The ultimate platform to publish, share, and discover 3D content. Features an AI-powered viewer to visualize models in photorealistic 3D.",

    icon: "📦", 

    color: "bg-gradient-to-br from-slate-500/10 via-gray-400/5 to-neutral-500/5",

    link: "https://sketchfab.com/",

    type: "external",

    category: "multimodal",

    popularity: 4,

    freeTier: true,

    tags: ["3D", "Animation", "Models"]
  },
  {
    id: 3,
    name: "Pencil Gemini",
    description: "Google's powerful multimodal model. Seamlessly processes text, code, and images with deep integration into the Google ecosystem.",
    icon: "🔷",
    color: "bg-gradient-to-br from-blue-500/10 via-cyan-400/5 to-sky-500/5",
    link: "https://gemini.google.com/",
    type: "external",
    category: "multimodal",
    popularity: 4,
    freeTier: true,
    tags: ["Multimodal", "Google", "Fast"]
  },
  {
    id: 4,
    name: "Pencil Claude",
    description: "Known for its sophisticated reasoning and human-like writing style. Ideal for long-form document analysis and complex instructions.",
    icon: "🧠",
    color: "bg-gradient-to-br from-orange-500/10 via-amber-400/5 to-yellow-500/5",
    link: "https://claude.ai/",
    type: "external",
    category: "chat",
    popularity: 4,
    freeTier: true,
    tags: ["Reasoning", "Safe-AI", "Writing"]
  },
  {
    id: 5,
    name: "Pencil DALL-E",
    description: "Directly integrated with OpenAI, it turns text descriptions into vibrant images and allows for intuitive in-painting edits.",
    icon: "🖼️",
    color: "bg-gradient-to-br from-pink-500/10 via-rose-400/5 to-red-500/5",
    link: "https://openai.com/dall-e-3",
    type: "external",
    category: "image",
    popularity: 4,
    freeTier: false,
    tags: ["DALL-E 3", "OpenAI", "Visuals"]
  },
  {
    id: 6,
    name: "Pencil GitHub Copilot",
    description: "The world's most widely used AI developer tool. Autocompletes code, writes unit tests, and explains complex snippets in real-time.",
    icon: "💻",
    color: "bg-gradient-to-br from-indigo-500/10 via-purple-400/5 to-blue-500/5",
    link: "https://github.com/features/copilot",
    type: "external",
    category: "code",
    popularity: 5,
    freeTier: false,
    tags: ["VS Code", "Programming", "Efficiency"]
  },
  {
    id: 8,
    name: "Pencil Perplexity",
    description: "A research-focused search engine that provides cited answers from the live web. Perfect for fact-checking and deep learning.",
    icon: "🔍",
    color: "bg-gradient-to-br from-cyan-500/10 via-teal-400/5 to-emerald-500/5",
    link: "https://www.perplexity.ai/",
    type: "external",
    category: "search",
    popularity: 4,
    freeTier: true,
    tags: ["Search", "Citations", "Real-time"]
  },
  {
    id: 11,
    name: "Pencil Runway ML",
    description: "Revolutionizing video production with Gen-3 technology. Edit, expand, and generate high-fidelity video from simple text prompts.",
    icon: "🎥",
    color: "bg-gradient-to-br from-red-500/10 via-pink-400/5 to-rose-500/5",
    link: "https://runwayml.com/",
    type: "external",
    category: "video",
    popularity: 3,
    freeTier: true,
    tags: ["Video Gen", "VFX", "Creative"]
  },
  {
    id: 12,
    name: "Pencil Notion AI",
    description: "Bring AI power directly into your workspace. Automate notes, summarize long documents, and draft wikis in seconds.",
    icon: "📝",
    color: "bg-gradient-to-br from-black/10 via-gray-400/5 to-slate-500/5",
    link: "https://www.notion.so/product/ai",
    type: "external",
    category: "writing",
    popularity: 3,
    freeTier: false,
    tags: ["Productivity", "Notes", "Wiki"]
  },
  {
    id: 18,
    name: "Pencil Suno AI",
    description: "Create full-length songs with lyrics and vocals from a single prompt. The most advanced AI for high-fidelity music generation.",
    icon: "🎵",
    color: "bg-gradient-to-br from-fuchsia-500/10 via-pink-400/5 to-rose-500/5",
    link: "https://www.suno.ai/",
    type: "external",
    category: "multimodal",
    popularity: 3,
    freeTier: true,
    tags: ["Music", "Audio", "Creative"]
  },
  {
    id: 19,
    name: "Pencil Midjourney",
    description: "Unrivaled artistic image generation. Perfect for creating photorealistic environments, character designs, and cinematic visuals.",
    icon: "🎨",
    color: "bg-gradient-to-br from-purple-500/10 via-violet-400/5 to-fuchsia-500/5",
    link: "https://www.midjourney.com/",
    type: "external",
    category: "image",
    popularity: 5,
    freeTier: false,
    tags: ["Art", "Design", "Gen-AI"]
  }
];