import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import ModeSelector from "@/components/ModeSelector";
import PromptOutput from "@/components/PromptOutput";
import { showToast } from "@/lib/toast";
import { enhancePrompt } from "@/lib/enhancer";
import { ChevronLeft } from "lucide-react";

export default function Enhancer() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("general");
  const [isLoading, setIsLoading] = useState(false);

  const handleEnhance = async () => {
    if (!input.trim()) {
      showToast.error("Please enter a prompt to enhance");
      return;
    }

    setIsLoading(true);
    try {
      const enhanced = await enhancePrompt(input, mode);
      setOutput(enhanced);
    } catch (error) {
      showToast.error("Failed to enhance prompt. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  const inputCharCount = input.length;

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="border-b border-white/10 bg-background/80 backdrop-blur-lg sticky top-16 z-40"
      >
        <div className="container py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </Link>
          <h1 className="font-poppins font-bold text-xl text-foreground">
            Prompt Enhancer
          </h1>
          <div className="w-12" />
        </div>
      </motion.div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Input Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4 p-6 rounded-xl bg-white/8 backdrop-blur-lg border border-white/10 shadow-lg shadow-purple-500/5"
            >
              <div>
                <label className="text-sm font-poppins font-bold text-foreground block mb-2">
                  Your Prompt
                </label>
                <Textarea
                  placeholder="What would you like AI to help you with?"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="bg-white/5 border-white/10 hover:border-white/20 transition-colors resize-none h-32"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {inputCharCount} characters
                </p>
              </div>

              <ModeSelector value={mode} onChange={setMode} />

              <div className="flex gap-2">
                <Button
                  onClick={handleEnhance}
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 flex-1 shadow-lg shadow-purple-500/30"
                >
                  {isLoading ? "Enhancing..." : "Enhance Prompt"}
                </Button>
                <Button
                  onClick={handleClear}
                  variant="outline"
                  className="border-white/10 hover:bg-white/10"
                >
                  Clear
                </Button>
              </div>
            </motion.div>

            <Separator className="bg-white/10" />

            {/* Output Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex-1 flex flex-col min-h-0 p-6 rounded-xl bg-white/8 backdrop-blur-lg border border-white/10 shadow-lg shadow-purple-500/5"
            >
              <PromptOutput
                content={output}
                isLoading={isLoading}
                onCopy={() => {}}
                onRegenerate={handleEnhance}
                onDownload={() => {}}
              />
            </motion.div>
          </div>

          {/* Sidebar - Tips */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-32 h-[calc(100vh-200px)] flex flex-col bg-white/8 backdrop-blur-lg rounded-xl border border-white/10 p-4 shadow-lg shadow-purple-500/5 overflow-y-auto">
              <h3 className="font-poppins font-bold text-foreground mb-4">
                Enhancement Tips
              </h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-accent mb-2">Be Specific</p>
                  <p className="text-muted-foreground">
                    The more details you provide, the better the enhancement.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-accent mb-2">Choose the Right Mode</p>
                  <p className="text-muted-foreground">
                    Select a mode that matches your use case for tailored guidance.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-accent mb-2">Provide Context</p>
                  <p className="text-muted-foreground">
                    Include background information about who the output is for.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-accent mb-2">Set Constraints</p>
                  <p className="text-muted-foreground">
                    Mention any limitations like length, tone, or format requirements.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-accent mb-2">Define Success</p>
                  <p className="text-muted-foreground">
                    Be clear about what a good response looks like to you.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-accent mb-2">Available Modes</p>
                  <ul className="text-muted-foreground space-y-1 text-xs">
                    <li>• General: Universal enhancement</li>
                    <li>• Writing: Articles, blogs, content</li>
                    <li>• Coding: Technical implementations</li>
                    <li>• Image: Visual generation prompts</li>
                    <li>• Marketing: Promotional content</li>
                    <li>• Study: Learning materials</li>
                    <li>• Business: Strategic planning</li>
                    <li>• Resume: Career documents</li>
                    <li>• Research: Academic work</li>
                    <li>• Social: Social media content</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
