import { Heart, Share2, Palette, Sparkles } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

export const Features = () => {
  const features = [
    {
      icon: Heart,
      title: "Personalized Messages",
      description: "Craft heartfelt dedications with customizable templates that truly express your feelings."
    },
    {
      icon: Palette,
      title: "Beautiful Themes",
      description: "Choose from stunning, professionally designed templates for every occasion and emotion."
    },
    {
      icon: Sparkles,
      title: "Add Media & Music",
      description: "Enhance your dedication with photos and background music to create a complete experience."
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description: "Share your creation instantly via social media or generate a unique shareable link."
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-gradient-primary">DedicateMe</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create memorable, heartfelt dedications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
