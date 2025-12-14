import { ReminderTemplate } from "@/data/reminderTemplates";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface ReminderCardProps {
  template: ReminderTemplate;
  currentIndex: number;
  total: number;
}

const ReminderCard = ({ template, currentIndex, total }: ReminderCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${template.title}\n\n${template.message}\n\n${template.reason}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      key={template.id}
      className="bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-8 max-w-lg w-full animate-fade-in"
    >
      {/* Theme Badge */}
      <div className="flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium">
          <span>{template.emoji}</span>
          <span>{template.theme}</span>
        </span>
        <span className="text-muted-foreground text-sm font-medium">
          {currentIndex + 1} / {total}
        </span>
      </div>

      {/* Title */}
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4 leading-tight">
        {template.title}
      </h2>

      {/* Message */}
      <p className="text-foreground text-lg leading-relaxed mb-6">
        {template.message}
      </p>

      {/* Reason */}
      <div className="bg-muted/50 rounded-xl p-4 border-l-4 border-secondary">
        <p className="text-muted-foreground text-sm leading-relaxed">
          <span className="font-semibold text-secondary">Why this matters: </span>
          {template.reason}
        </p>
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="mt-6 inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors duration-200 text-sm font-medium"
      >
        {copied ? (
          <>
            <Check size={16} />
            <span>Copied to clipboard!</span>
          </>
        ) : (
          <>
            <Copy size={16} />
            <span>Copy template</span>
          </>
        )}
      </button>
    </div>
  );
};

export default ReminderCard;
