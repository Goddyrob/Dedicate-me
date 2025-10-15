import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface TemplateCardProps {
  name: string;
  description: string;
  image: string;
  isSelected?: boolean;
  onSelect: () => void;
}

export const TemplateCard = ({ name, description, image, isSelected, onSelect }: TemplateCardProps) => {
  return (
    <Card className="group relative overflow-hidden cursor-pointer hover:shadow-large transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50"
      style={{ borderColor: isSelected ? 'hsl(var(--primary))' : undefined }}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {isSelected && (
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-glow">
            <Check className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-muted-foreground mb-4 text-sm">{description}</p>
        <Button 
          onClick={onSelect}
          variant={isSelected ? "default" : "outline"}
          className="w-full transition-all duration-300"
        >
          {isSelected ? "Selected" : "Select Template"}
        </Button>
      </div>
    </Card>
  );
};
