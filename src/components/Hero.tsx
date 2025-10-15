import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <Heart className="w-5 h-5 fill-current" />
            <span className="text-sm font-medium">Express Your Love</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Create Beautiful
            <br />
            <span className="text-white/90">Dedications</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto text-white/90 font-light">
            Share heartfelt messages with stunning templates and personalized media.
            Make every moment unforgettable.
          </p>
          
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 h-auto font-semibold shadow-large hover:shadow-glow transition-all duration-300 hover:scale-105"
          >
            Start Creating Now
          </Button>

          <p className="mt-6 text-white/80 text-sm">
            Join thousands creating beautiful dedications every day
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
