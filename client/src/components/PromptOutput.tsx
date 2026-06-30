import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Copy, Download, RotateCcw } from "lucide-react";
import { showToast } from "@/lib/toast";

interface PromptOutputProps {
  content: string;
  isLoading: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
  onDownload: () => void;
}

export default function PromptOutput({
  content,
  isLoading,
  onCopy,
  onRegenerate,
  onDownload,
}: PromptOutputProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    showToast.success("Copied to clipboard!");
    onCopy();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "enhanced-prompt.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast.success("Downloaded successfully!");
    onDownload();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <div className="mb-4">
        <h3 className="font-poppins font-bold text-lg text-foreground">
          Enhanced Prompt
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {content.length} characters
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-accent animate-spin mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">
                Enhancing your prompt...
              </p>
            </div>
          </motion.div>
        ) : content ? (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <div className="flex-1 bg-white/5 rounded-lg p-4 border border-white/10 overflow-y-auto mb-4">
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {content}
              </p>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Button
                size="sm"
                onClick={handleCopy}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 shadow-lg shadow-purple-500/30"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button
                size="sm"
                onClick={handleDownload}
                variant="outline"
                className="border-white/10 hover:bg-white/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Download TXT
              </Button>
              <Button
                size="sm"
                onClick={onRegenerate}
                variant="outline"
                className="border-white/10 hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
          >
            <div className="w-24 h-24 rounded-full bg-white/8 border border-white/10 flex items-center justify-center mb-4">
              <span className="text-4xl">✨</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your enhanced prompt will appear here
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
