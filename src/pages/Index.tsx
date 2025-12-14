import { useState } from "react";
import { reminderTemplates } from "@/data/reminderTemplates";
import ZabbotLogo from "@/components/ZabbotLogo";
import ReminderCard from "@/components/ReminderCard";
import NavigationButtons from "@/components/NavigationButtons";

const Index = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reminderTemplates.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? reminderTemplates.length - 1 : prev - 1
    );
  };

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-12">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <ZabbotLogo />
          <span className="text-sm text-muted-foreground font-medium hidden sm:block">
            Reminder Templates Preview
          </span>
        </div>
      </header>

      {/* Main Content */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-3">
            Notification Templates
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            10 unique reminder messages to encourage learners to continue their Yorùbá journey
          </p>
        </div>

        <ReminderCard 
          template={reminderTemplates[currentIndex]}
          currentIndex={currentIndex}
          total={reminderTemplates.length}
        />

        <NavigationButtons
          onPrevious={handlePrevious}
          onNext={handleNext}
          currentIndex={currentIndex}
          total={reminderTemplates.length}
        />
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 text-center">
        <p className="text-sm text-muted-foreground">
          Built with 💛 for the Zabbot product team
        </p>
      </footer>
    </main>
  );
};

export default Index;
