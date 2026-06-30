import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ExampleCardProps {
  before: string;
  after: string;
  index?: number;
}

export default function ExampleCard({
  before,
  after,
  index = 0,
}: ExampleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-100px" }}
      className="group relative rounded-xl overflow-hidden border border-white/10 bg-white/8 backdrop-blur-lg hover:border-white/20 transition-all duration-300 shadow-lg shadow-purple-500/5 hover:shadow-purple-500/15"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5" />

      <div className="relative z-10 p-6">
        {/* Before Section */}
        <div className="mb-6">
          <div className="text-xs font-poppins font-bold text-accent uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-accent/50" />
            Input
          </div>
          <p className="text-sm text-foreground leading-relaxed">{before}</p>
        </div>

        {/* Arrow Divider */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          <ArrowRight className="w-4 h-4 text-accent flex-shrink-0" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        </div>

        {/* After Section */}
        <div>
          <div className="text-xs font-poppins font-bold text-accent uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-accent" />
            Enhanced Output
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{after}</p>
        </div>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/5 group-hover:to-blue-500/5 transition-all duration-300" />
    </motion.div>
  );
}
