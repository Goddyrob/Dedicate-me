import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TemplateCard } from "./TemplateCard";
import sunsetImg from "@/assets/template-sunset.jpg";
import oceanImg from "@/assets/template-ocean.jpg";
import starryImg from "@/assets/template-starry.jpg";
import floralImg from "@/assets/template-floral.jpg";
import autumnImg from "@/assets/template-autumn.jpg";
import winterImg from "@/assets/template-winter.jpg";

export interface Template {
  id: string;
  name: string;
  description: string;
  image: string;
  colors: {
    primary: string;
    secondary: string;
  };
}

interface TemplateGalleryProps {
  onContinue: (template: Template) => void;
}

export const TemplateGallery = ({ onContinue }: TemplateGalleryProps) => {
  const templates: Template[] = [
    {
      id: "sunset",
      name: "Romantic Sunset",
      description: "Warm and passionate, perfect for romantic dedications",
      image: sunsetImg,
      colors: { primary: "#FF6B6B", secondary: "#FFD93D" }
    },
    {
      id: "ocean",
      name: "Ocean Breeze",
      description: "Calm and serene, ideal for peaceful messages",
      image: oceanImg,
      colors: { primary: "#4ECDC4", secondary: "#45B7AF" }
    },
    {
      id: "starry",
      name: "Starry Night",
      description: "Dreamy and magical, for special moments",
      image: starryImg,
      colors: { primary: "#9B59B6", secondary: "#E91E63" }
    },
    {
      id: "floral",
      name: "Floral Elegance",
      description: "Delicate and beautiful, perfect for celebrations",
      image: floralImg,
      colors: { primary: "#FF85A2", secondary: "#FFB7C5" }
    },
    {
      id: "autumn",
      name: "Autumn Warmth",
      description: "Cozy and heartwarming, great for gratitude",
      image: autumnImg,
      colors: { primary: "#F39C12", secondary: "#E67E22" }
    },
    {
      id: "winter",
      name: "Winter Magic",
      description: "Festive and enchanting, for holiday dedications",
      image: winterImg,
      colors: { primary: "#3498DB", secondary: "#ECF0F1" }
    }
  ];

  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-gradient-primary">Template</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select a beautiful template that matches the mood of your dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {templates.map((template, index) => (
            <div key={template.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <TemplateCard
                {...template}
                isSelected={selectedTemplate?.id === template.id}
                onSelect={() => setSelectedTemplate(template)}
              />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => selectedTemplate && onContinue(selectedTemplate)}
            disabled={!selectedTemplate}
            size="lg"
            className="px-8 py-6 h-auto text-lg font-semibold shadow-medium hover:shadow-large transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue with Selected Template
          </Button>
        </div>
      </div>
    </section>
  );
};
