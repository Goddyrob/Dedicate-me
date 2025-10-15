import { Heart } from "lucide-react";

interface LoadingAnimationProps {
  message?: string;
}

export const LoadingAnimation = ({ message = "Creating magic..." }: LoadingAnimationProps) => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="relative">
        {/* Animated hearts */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Center pulsing heart */}
          <Heart 
            className="absolute w-16 h-16 text-primary fill-current animate-pulse"
            style={{ animationDuration: '1.5s' }}
          />
          
          {/* Orbiting hearts */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Heart
              key={i}
              className="absolute w-8 h-8 text-primary fill-current"
              style={{
                animation: `orbit 3s linear infinite, heartbeat 1s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
                transform: `rotate(${i * 60}deg) translateX(80px) rotate(-${i * 60}deg)`
              }}
            />
          ))}
          
          {/* Floating hearts */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`float-${i}`}
              className="absolute"
              style={{
                animation: `float 4s ease-in-out infinite`,
                animationDelay: `${i * 1}s`,
                left: `${20 + i * 20}%`,
                top: `${10 + i * 15}%`
              }}
            >
              <Heart className="w-6 h-6 text-secondary fill-current opacity-60" />
            </div>
          ))}
        </div>
        
        {/* Loading text */}
        <div className="text-center mt-8">
          <p className="text-xl font-semibold text-gradient-primary animate-pulse">
            {message}
          </p>
          <div className="flex gap-1 justify-center mt-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                style={{
                  animation: `bounce 1.4s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(80px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(80px) rotate(-360deg);
          }
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0;
          }
          50% {
            transform: translateY(-60px) scale(1.2);
            opacity: 0.8;
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};
