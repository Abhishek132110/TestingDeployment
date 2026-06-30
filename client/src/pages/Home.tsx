import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";
import ExampleCard from "@/components/ExampleCard";
import {
  Zap,
  Copy,
  History,
  Sparkles,
  Layers,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Structured Enhancement",
    description:
      "Automatically organize vague ideas into clear objectives, context, requirements, and expected outputs.",
  },
  {
    icon: Layers,
    title: "10 Specialized Modes",
    description:
      "Tailor enhancements for writing, coding, images, marketing, research, and more—each with mode-specific guidance.",
  },
  {
    icon: Copy,
    title: "One-Click Copy",
    description:
      "Instantly copy enhanced prompts to your clipboard and paste directly into ChatGPT, Claude, or any AI tool.",
  },
  {
    icon: History,
    title: "Local History",
    description:
      "Your enhancement history stays on your device. No accounts, no tracking—just your prompts, always accessible.",
  },
  {
    icon: Zap,
    title: "Smart Formatting",
    description:
      "Get professionally formatted prompts with sections, emphasis, and structure that AI models understand better.",
  },
  {
    icon: Rocket,
    title: "Instant Results",
    description:
      "Transform rough ideas into expert-level instructions in seconds—no waiting, no API delays.",
  },
];

const examples = [
  {
    before: "Write a LinkedIn post about AI.",
    after:
      "Create a professional LinkedIn post (150-200 words) about the impact of AI on productivity. Tone: Inspiring but grounded. Include: 1) A hook about efficiency, 2) Real-world example, 3) Call-to-action. Format: Short paragraphs with line breaks. Target audience: Tech professionals and entrepreneurs.",
  },
  {
    before: "Generate an image of a sunset.",
    after:
      "Generate a photorealistic image of a coastal sunset. Composition: Rule of thirds with golden hour lighting. Camera: Wide-angle lens, low angle. Colors: Warm oranges, purples, and deep blues. Style: Cinematic, inspired by landscape photography. Quality: 4K resolution, sharp focus. Aspect ratio: 16:9.",
  },
  {
    before: "Write code to sort an array.",
    after:
      "Write a TypeScript function that sorts an array of objects by multiple properties. Requirements: Handle ascending/descending order, support nested properties, include error handling. Constraints: O(n log n) time complexity, no external libraries. Expected output: Fully typed function with JSDoc comments and unit tests.",
  },
  {
    before: "Create a marketing email.",
    after:
      "Write a marketing email (150-200 words) promoting a new SaaS product. Tone: Friendly, professional. Structure: Subject line, greeting, value proposition, 2-3 benefits, CTA, signature. Target audience: Small business owners. Goal: 25% click-through rate on CTA button.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/manus-storage/hero-background_a687647b.png"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-xs font-poppins font-bold text-accent uppercase tracking-wide">
                ⚡ Prompt Enhancement
              </span>
            </div>

            <h1 className="font-poppins font-bold text-5xl md:text-6xl leading-tight text-foreground mb-6">
              Transform Rough Prompts into{" "}
              <span className="boost-accent">AI-Ready Instructions</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Stop wasting time rewriting prompts. PromptBoost instantly structures your ideas into clear, detailed instructions that ChatGPT, Claude, Gemini, and other AI models understand perfectly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/enhancer" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 w-full sm:w-auto"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Enhance Your Prompt
                </Button>
              </Link>
              <a href="#examples">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-card w-full sm:w-auto"
                >
                  See Examples
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl blur-3xl" />
              <img
                src="/manus-storage/empty-state-illustration_558b2564.png"
                alt="AI Enhancement illustration"
                className="relative w-full h-auto rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-4">
              Built for Prompt Mastery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to write better prompts and get better AI results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-4">
              From Rough to Refined
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how PromptBoost transforms vague ideas into structured, AI-optimized instructions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {examples.map((example, index) => (
              <ExampleCard key={index} {...example} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="container text-center"
        >
          <h2 className="font-poppins font-bold text-4xl md:text-5xl text-foreground mb-6">
            Ready to Enhance Your Prompts?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start now. No sign-up. No tracking. Your enhancement history stays on your device.
          </p>
          <Link href="/enhancer">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0"
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Enhancing
            </Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
