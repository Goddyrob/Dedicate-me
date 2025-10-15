import { useState, useRef, ChangeEvent } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Upload, Image as ImageIcon, Music, X } from "lucide-react";
import { toast } from "sonner";

interface MediaUploadStepProps {
  onImageUpload: (file: File, preview: string) => void;
  onAudioUpload: (file: File, name: string) => void;
  currentImage?: { file: File; preview: string } | null;
  currentAudio?: { file: File; name: string } | null;
  onRemoveImage: () => void;
  onRemoveAudio: () => void;
}

export const MediaUploadStep = ({
  onImageUpload,
  onAudioUpload,
  currentImage,
  currentAudio,
  onRemoveImage,
  onRemoveAudio
}: MediaUploadStepProps) => {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingImage, setIsDraggingImage] = useState(false);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file");
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageUpload(file, event.target.result as string);
          toast.success("Image uploaded successfully!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/')) {
        toast.error("Please upload an audio file");
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error("Audio size should be less than 10MB");
        return;
      }

      onAudioUpload(file, file.name);
      toast.success("Audio uploaded successfully!");
    }
  };

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingImage(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageUpload(file, event.target.result as string);
          toast.success("Image uploaded successfully!");
        }
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please drop an image file");
    }
  };

  return (
    <div className="space-y-6">
      {/* Image Upload */}
      <Card className="p-6">
        <Label className="text-lg font-semibold mb-4 block flex items-center gap-2">
          <ImageIcon className="w-5 h-5" />
          Add a Photo (Optional)
        </Label>
        
        {currentImage ? (
          <div className="relative">
            <img 
              src={currentImage.preview} 
              alt="Uploaded" 
              className="w-full h-64 object-cover rounded-lg"
            />
            <Button
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2"
              onClick={onRemoveImage}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 cursor-pointer hover:border-primary hover:bg-accent/50 ${
              isDraggingImage ? 'border-primary bg-accent/50 scale-105' : 'border-border'
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingImage(true);
            }}
            onDragLeave={() => setIsDraggingImage(false)}
            onDrop={handleImageDrop}
            onClick={() => imageInputRef.current?.click()}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-lg font-medium mb-1">
                  {isDraggingImage ? 'Drop your image here' : 'Click to upload or drag and drop'}
                </p>
                <p className="text-sm text-muted-foreground">
                  PNG, JPG or WEBP (max. 5MB)
                </p>
              </div>
            </div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        )}
      </Card>

      {/* Audio Upload */}
      <Card className="p-6">
        <Label className="text-lg font-semibold mb-4 block flex items-center gap-2">
          <Music className="w-5 h-5" />
          Add Background Music (Optional)
        </Label>
        
        {currentAudio ? (
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-secondary flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium">{currentAudio.name}</p>
                <p className="text-sm text-muted-foreground">Ready to play</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemoveAudio}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full h-auto py-6 flex items-center gap-4 hover:bg-accent transition-all duration-300"
              onClick={() => audioInputRef.current?.click()}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium">Upload Your Music</p>
                <p className="text-sm text-muted-foreground">MP3, WAV, or OGG (max. 10MB)</p>
              </div>
            </Button>
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              className="hidden"
            />
          </div>
        )}
      </Card>

      <p className="text-sm text-muted-foreground text-center">
        Add images and music to make your dedication even more special
      </p>
    </div>
  );
};
