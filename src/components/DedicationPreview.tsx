import { Card } from "@/components/ui/card";
import { DedicationData } from "./CreationWizard";
import { Heart } from "lucide-react";

interface DedicationPreviewProps {
  dedication: DedicationData;
}

export const DedicationPreview = ({ dedication }: DedicationPreviewProps) => {
  return (
    <Card className="overflow-hidden shadow-large">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={dedication.imagePreview || dedication.template.image} 
          alt={dedication.template.name}
          className="w-full h-full object-cover"
        />
        {!dedication.imagePreview && (
          <div 
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${dedication.template.colors.primary}99 0%, ${dedication.template.colors.secondary}99 100%)`
            }}
          />
        )}
      </div>
      
      <div className="p-8 bg-card">
        <div className="text-center mb-6">
          <Heart className="w-12 h-12 mx-auto mb-4 text-primary fill-current" />
          <h3 className="text-3xl font-bold mb-2">
            {dedication.title || "Your Dedication Title"}
          </h3>
        </div>

        <div className="mb-6 p-6 bg-muted/50 rounded-lg">
          <p className="text-lg leading-relaxed whitespace-pre-wrap">
            {dedication.message || "Your heartfelt message will appear here..."}
          </p>
        </div>

        <div className="flex justify-between items-center pt-6 border-t">
          <div>
            <p className="text-sm text-muted-foreground">To</p>
            <p className="font-semibold text-lg">{dedication.to || "Recipient"}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">From</p>
            <p className="font-semibold text-lg">{dedication.from || "Your Name"}</p>
          </div>
        </div>

        {dedication.audioName && (
          <div className="mt-4 p-3 bg-accent rounded-lg flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-secondary flex items-center justify-center flex-shrink-0">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Background Music</p>
              <p className="text-sm font-medium truncate">{dedication.audioName}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
