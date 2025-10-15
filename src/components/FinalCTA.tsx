import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface FinalCTAProps {
  onGetStarted: () => void;
}

export const FinalCTA = ({ onGetStarted }: FinalCTAProps) => {
  return (
    <section className="py-20 bg-gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-white rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border-4 border-white rounded-full" />
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-3xl mx-auto text-white animate-fade-in">
          <Heart className="w-16 h-16 mx-auto mb-6 fill-current" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Create Something Beautiful?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95 font-light">
            Join thousands making unforgettable memories every day
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-7 h-auto font-semibold shadow-large hover:shadow-glow transition-all duration-300 hover:scale-105"
          >
            Start Creating Now
          </Button>
          <p className="mt-6 text-white/90 text-sm">
            Free to use • No registration required • Share instantly
          </p>
        </div>
      </div>
    </section>
  );
};
