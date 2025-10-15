import { useEffect, useState, useRef } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { DedicationPreview } from "@/components/DedicationPreview";
import type { DedicationData } from "@/components/CreationWizard";
import { Card } from "@/components/ui/card";

interface SharedDedication {
  title?: string;
  message?: string;
  to?: string;
  from?: string;
  template?: DedicationData['template'];
  audioData?: string;
  imagePreview?: string;
  audioName?: string;
}

const STORAGE_KEY = "shared_dedications";

const parseFromQuery = (search: string): SharedDedication | null => {
  const params = new URLSearchParams(search);
  const encoded = params.get("data");
  if (!encoded) return null;
  try {
    const json = atob(encoded);
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const getFromStorage = (id: string): SharedDedication | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw || "{}");
    return map[id] || null;
  } catch {
    return null;
  }
};

export default function DedicationPage() {
  const { id } = useParams();
  const { search } = useLocation();
  const [data, setData] = useState<SharedDedication | null>(null);

  useEffect(() => {
    const load = async () => {
      // Try server fetch first
      const SHARE_API = import.meta.env.VITE_SHARE_API || '';
      if (id) {
        try {
          const resp = await fetch(`${SHARE_API}/api/share/${id}`);
          if (resp.ok) {
            const json = await resp.json();
            setData(json as SharedDedication);
            return;
          }
        } catch {
          // ignore server errors
        }
      }

      const fromQuery = parseFromQuery(search);
      if (fromQuery) {
        setData(fromQuery);
        return;
      }

      if (id) {
        const fromStorage = getFromStorage(id);
        if (fromStorage) setData(fromStorage);
      }
    };

    load();
  }, [id, search]);

  if (!data) {
    return (
      <section className="py-32">
        <div className="container mx-auto text-center">
          <Card className="p-12">
            <h2 className="text-3xl font-bold mb-4">Dedication not found</h2>
            <p className="text-muted-foreground mb-6">The dedication link may be expired or invalid.</p>
            <Link to="/" className="text-primary underline">Return Home</Link>
          </Card>
        </div>
      </section>
    );
  }

  // Convert to the DedicationPreview's expected shape
  const dedication: DedicationData = {
    title: data.title || "",
    message: data.message || "",
    to: data.to || "",
    from: data.from || "",
    template: data.template || { name: "Template", image: "", colors: { primary: "#ff6b6b", secondary: "#4dd0e1" } },
    imagePreview: data.imagePreview,
    audioName: data.audioName,
  } as DedicationData;

  return (
    <section className="py-20 bg-background min-h-screen">
      <div className="container mx-auto max-w-3xl">
        <DedicationPreview dedication={dedication} />
        {data?.audioData && (
          <AudioPlayer audioData={data.audioData} audioName={data.audioName} />
        )}
      </div>
    </section>
  );
}

function AudioPlayer({ audioData, audioName }: { audioData: string; audioName?: string }) {
  const [isPlaying, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    const tryPlay = async () => {
      try {
        await audioRef.current!.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };
    tryPlay();
  }, []);

  return (
    <div className="mt-6 p-4 bg-muted rounded-lg flex items-center gap-4">
      <audio ref={audioRef} src={audioData} preload="auto" />
      <div className="flex-1">
        <p className="font-medium">Background music</p>
        {audioName && <p className="text-sm text-muted-foreground">{audioName}</p>}
      </div>
      <div>
        <button
          className="px-4 py-2 bg-primary text-white rounded-lg"
          onClick={() => {
            if (!audioRef.current) return;
            if (isPlaying) {
              audioRef.current.pause();
              setPlaying(false);
            } else {
              audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
            }
          }}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
