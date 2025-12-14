import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavigationButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}

const NavigationButtons = ({ onPrevious, onNext, currentIndex, total }: NavigationButtonsProps) => {
  return (
    <div className="flex items-center gap-4 mt-8">
      <button
        onClick={onPrevious}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-card shadow-card hover:shadow-card-hover border border-border hover:border-secondary transition-all duration-200 text-muted-foreground hover:text-secondary"
        aria-label="Previous template"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Progress Dots */}
      <div className="flex items-center gap-2">
        {Array.from({ length: total }).map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? "w-6 bg-secondary" 
                : "w-2 bg-border hover:bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary shadow-button hover:bg-primary transition-all duration-200 text-secondary-foreground"
        aria-label="Next template"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default NavigationButtons;
