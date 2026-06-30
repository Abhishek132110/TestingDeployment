import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const ENHANCEMENT_MODES = {
  general:
    "Enhance this prompt by making it clearer, more detailed, and structured for AI models.",
  writing:
    "Enhance this writing prompt by specifying: tone, audience, style, length, and formatting requirements.",
  coding:
    "Enhance this coding prompt by including: programming language, framework, constraints, edge cases, and expected output format.",
  image:
    "Enhance this image generation prompt by specifying: composition, lighting, camera angle, colors, artistic style, quality, and aspect ratio.",
  marketing:
    "Enhance this marketing prompt by including: target audience, tone, key benefits, call-to-action, and desired outcome.",
  study:
    "Enhance this study prompt by including: learning objectives, difficulty level, format, and assessment criteria.",
  business:
    "Enhance this business prompt by including: context, stakeholders, desired outcomes, constraints, and success metrics.",
  resume:
    "Enhance this resume prompt by including: job title, industry, experience level, and key achievements to highlight.",
  research:
    "Enhance this research prompt by including: research question, methodology, scope, and expected findings.",
  social:
    "Enhance this social media prompt by including: platform, tone, target audience, engagement goals, and content format.",
};

interface ModeSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-poppins font-bold text-foreground">
        Enhancement Mode
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="bg-card border-border hover:border-accent/50 transition-colors">
          <SelectValue placeholder="Select a mode" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border">
          <SelectItem value="general">General</SelectItem>
          <SelectItem value="writing">Writing</SelectItem>
          <SelectItem value="coding">Coding</SelectItem>
          <SelectItem value="image">Image Generation</SelectItem>
          <SelectItem value="marketing">Marketing</SelectItem>
          <SelectItem value="study">Study</SelectItem>
          <SelectItem value="business">Business</SelectItem>
          <SelectItem value="resume">Resume</SelectItem>
          <SelectItem value="research">Research</SelectItem>
          <SelectItem value="social">Social Media</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
