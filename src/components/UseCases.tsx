import { Heart, Calendar, Gift, Users } from "lucide-react";

export const UseCases = () => {
  const useCases = [
    {
      icon: Heart,
      title: "Romantic Gestures",
      description: "Express your love with heartfelt dedications for anniversaries, date nights, or just because."
    },
    {
      icon: Calendar,
      title: "Birthdays",
      description: "Make birthdays extra special with personalized messages and beautiful memories."
    },
    {
      icon: Gift,
      title: "Special Occasions",
      description: "Celebrate milestones, achievements, and life's precious moments with style."
    },
    {
      icon: Users,
      title: "Friendships",
      description: "Show appreciation for friends and family with touching dedications they'll treasure."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Perfect for <span className="text-gradient-secondary">Everyone</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether it's love, friendship, or celebration - create the perfect dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-secondary mb-4">
                <useCase.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
