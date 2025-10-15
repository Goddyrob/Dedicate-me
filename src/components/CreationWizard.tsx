import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Share2 } from "lucide-react";
import { Template } from "./TemplateGallery";
import { DedicationPreview } from "./DedicationPreview";
import { MediaUploadStep } from "./MediaUploadStep";
import { LoadingAnimation } from "./LoadingAnimation";
import { toast } from "sonner";

interface CreationWizardProps {
  template: Template;
  onBack: () => void;
}

export interface DedicationData {
  title: string;
  message: string;
  to: string;
  from: string;
  template: Template;
  imageFile?: File;
  imagePreview?: string;
  audioFile?: File;
  audioName?: string;
}

export const CreationWizard = ({ template, onBack }: CreationWizardProps) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [dedication, setDedication] = useState<DedicationData>({
    title: "",
    message: "",
    to: "",
    from: "",
    template
  });

  const handleInputChange = (field: keyof DedicationData, value: string) => {
    setDedication(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (file: File, preview: string) => {
    setDedication(prev => ({ ...prev, imageFile: file, imagePreview: preview }));
  };

  const handleAudioUpload = (file: File, name: string) => {
    setDedication(prev => ({ ...prev, audioFile: file, audioName: name }));
  };

  const handleRemoveImage = () => {
    setDedication(prev => ({ ...prev, imageFile: undefined, imagePreview: undefined }));
  };

  const handleRemoveAudio = () => {
    setDedication(prev => ({ ...prev, audioFile: undefined, audioName: undefined }));
  };

  const isStepValid = () => {
    if (step === 1) {
      return dedication.title && dedication.message && dedication.to && dedication.from;
    }
    return true;
  };

  const handleNextStep = async () => {
    if (step === 2) {
      setIsLoading(true);
      // Simulate processing time for uploads
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
    }
    setStep(step + 1);
  };

  // Resize/compress a dataURL image to limit URL length before embedding
  const compressDataUrl = (dataUrl: string, maxDim = 1200, quality = 0.8): Promise<string> => {
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => {
          const { width, height } = img;
          const ratio = Math.min(1, maxDim / Math.max(width, height));
          const w = Math.round(width * ratio);
          const h = Math.round(height * ratio);
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(dataUrl);
          ctx.drawImage(img, 0, 0, w, h);
          // Output as JPEG to reduce size
          const out = canvas.toDataURL('image/jpeg', quality);
          resolve(out);
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      } catch {
        resolve(dataUrl);
      }
    });
  };

  const handleShare = async () => {
    // Prepare a serializable object (exclude File objects)
    type SharePayload = {
      title?: string;
      message?: string;
      to?: string;
      from?: string;
      template?: DedicationData['template'];
      imagePreview?: string;
      audioName?: string;
      audioData?: string;
    };

    const payload: SharePayload = {
      title: dedication.title,
      message: dedication.message,
      to: dedication.to,
      from: dedication.from,
      template: dedication.template,
      imagePreview: dedication.imagePreview,
      audioName: dedication.audioName,
    };

    // If there's an audio file, serialize it as a data URL so server can store/play it
    if (dedication.audioFile) {
      try {
        const audioData = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) resolve(e.target.result as string);
            else reject(new Error('no result'));
          };
          reader.onerror = () => reject(new Error('read error'));
          reader.readAsDataURL(dedication.audioFile!);
        });
        payload.audioData = audioData;
      } catch {
        // ignore audio read failures
      }
    }

    // If image preview exists and is large, compress it to reduce URL length
    if (payload.imagePreview && payload.imagePreview.length > 200000) {
      try {
        const compressed = await compressDataUrl(payload.imagePreview, 1200, 0.75);
        payload.imagePreview = compressed;
      } catch {
        // ignore compression failures
      }
    }

    const json = JSON.stringify(payload);
    const encoded = btoa(json);
    const id = Date.now().toString();

    // Persist in localStorage as a fallback
    try {
      const key = 'shared_dedications';
      const raw = localStorage.getItem(key);
      const map = raw ? JSON.parse(raw) : {};
      map[id] = payload;
      localStorage.setItem(key, JSON.stringify(map));
    } catch {
      // ignore storage errors
    }

    // Try to POST to the share server to create a short id
    let shareId = null;
  const SHARE_API = import.meta.env.VITE_SHARE_API || '';
    try {
      const resp = await fetch(`${SHARE_API}/api/share`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (resp.ok) {
        const body = await resp.json();
        shareId = body.id;
      }
    } catch (err) {
      // server might be down — fall back to embedded data
    }

    const shareUrl = shareId
      ? `${window.location.origin}/dedication/${shareId}`
      : `${window.location.origin}/dedication/${id}?data=${encodeURIComponent(encoded)}`;

    if (navigator.share) {
      navigator.share({
        title: dedication.title,
        text: `Check out this dedication from ${dedication.from}!`,
        url: shareUrl
      }).catch(() => {
        navigator.clipboard.writeText(shareUrl);
        toast.success("Link copied to clipboard!");
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <>
      {isLoading && <LoadingAnimation message="Processing your media..." />}
      
      <section className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8 flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={step === 1 ? onBack : () => setStep(step - 1)}
              className="gap-2"
              disabled={isLoading}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="flex-1">
              <div className="flex gap-2">
                {[1, 2, 3].map(i => (
                  <div
                    key={i}
                    className={`h-2 rounded-full flex-1 transition-all duration-300 ${
                      i <= step ? 'bg-gradient-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-3xl font-bold mb-6">
                {step === 1 ? 'Create Your Message' : step === 2 ? 'Add Media' : 'Preview & Share'}
              </h2>

              {step === 1 ? (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="title" className="text-base mb-2 block">
                      Title *
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Happy Birthday My Love"
                      value={dedication.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-base mb-2 block">
                      Your Message *
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Write your heartfelt message here..."
                      value={dedication.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="min-h-[200px] text-base resize-none"
                      maxLength={500}
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      {dedication.message.length}/500 characters
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="to" className="text-base mb-2 block">
                        To (Recipient) *
                      </Label>
                      <Input
                        id="to"
                        placeholder="e.g., Sarah"
                        value={dedication.to}
                        onChange={(e) => handleInputChange('to', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="from" className="text-base mb-2 block">
                        From (Your Name) *
                      </Label>
                      <Input
                        id="from"
                        placeholder="e.g., John"
                        value={dedication.from}
                        onChange={(e) => handleInputChange('from', e.target.value)}
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleNextStep}
                    disabled={!isStepValid()}
                    className="w-full gap-2 h-12 text-lg"
                  >
                    Next: Add Media
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              ) : step === 2 ? (
                <MediaUploadStep
                  onImageUpload={handleImageUpload}
                  onAudioUpload={handleAudioUpload}
                  currentImage={dedication.imageFile ? { file: dedication.imageFile, preview: dedication.imagePreview! } : null}
                  currentAudio={dedication.audioFile ? { file: dedication.audioFile, name: dedication.audioName! } : null}
                  onRemoveImage={handleRemoveImage}
                  onRemoveAudio={handleRemoveAudio}
                />
              ) : step === 3 ? (
                <div className="space-y-6">
                  <p className="text-muted-foreground">
                    Your dedication is ready! Share it with your loved one through social media or copy the link.
                  </p>

                  <Button
                    onClick={handleShare}
                    className="w-full gap-2 h-12 text-lg"
                  >
                    <Share2 className="w-5 h-5" />
                    Share Dedication
                  </Button>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground text-center">
                      Your dedication link will be generated and ready to share
                    </p>
                  </div>
                </div>
              ) : null}

              {step === 2 && (
                <div className="mt-6">
                  <Button
                    onClick={handleNextStep}
                    className="w-full gap-2 h-12 text-lg"
                    disabled={isLoading}
                  >
                    Continue to Preview
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-8 h-fit">
            <DedicationPreview dedication={dedication} />
          </div>
        </div>
        </div>
      </section>
    </>
  );
};
