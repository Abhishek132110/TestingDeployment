import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Trash2, Copy, ChevronDown, X } from "lucide-react";
import { PromptHistoryItem } from "@/lib/storage";
import { showToast } from "@/lib/toast";
import { useState } from "react";

interface HistoryPanelProps {
  items: PromptHistoryItem[];
  onSelect: (item: PromptHistoryItem) => void;
  onDelete: (id: string) => void;
}

export default function HistoryPanel({
  items,
  onSelect,
  onDelete,
}: HistoryPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCopy = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    showToast.success("Copied to clipboard!");
  };

  const handleSelectItem = (item: PromptHistoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(item);
  };

  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(id);
  };

  const handleToggleExpand = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === itemId ? null : itemId);
  };

  const handleCloseExpanded = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(null);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <h3 className="font-poppins font-bold text-lg text-foreground">
          History
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {items.length} saved prompts
        </p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        <AnimatePresence mode="wait">
          {items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-32 text-center"
            >
              <p className="text-sm text-muted-foreground">
                No history yet. Start enhancing!
              </p>
            </motion.div>
          ) : (
            items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >
                <button
                  onClick={(e) => handleToggleExpand(item.id, e)}
                  className="w-full text-left p-3 rounded-lg bg-white/8 border border-white/10 hover:border-white/20 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-poppins font-bold text-accent uppercase tracking-wide mb-1">
                        {item.mode}
                      </p>
                      <p className="text-sm text-foreground truncate">
                        {item.input}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDate(item.timestamp)}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground transition-transform duration-200 flex-shrink-0 ${
                        expandedId === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {expandedId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="p-3 bg-white/5 border-l-2 border-accent/30 mt-1 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs text-muted-foreground">
                            Enhanced output:
                          </p>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-5 w-5 p-0 hover:bg-white/10"
                            onClick={handleCloseExpanded}
                          >
                            <X className="w-3 h-3 text-muted-foreground" />
                          </Button>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed mb-3 max-h-24 overflow-y-auto">
                          {item.output}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs border-white/10 hover:bg-white/10 flex-1"
                            onClick={(e) => handleSelectItem(item, e)}
                          >
                            Reuse
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs border-white/10 hover:bg-white/10"
                            onClick={(e) => handleCopy(item.output, e)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs border-white/10 hover:bg-destructive/20 hover:text-destructive"
                            onClick={(e) => handleDeleteItem(item.id, e)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
