import React, { useState, useRef, useCallback, useEffect } from "react";
import jsQR from "jsqr";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Upload, Camera, Link as LinkIcon, Copy } from "lucide-react";

export function QRScanner() {
  const [mode, setMode] = useState<"camera" | "file">("file");
  const [result, setResult] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const requestRef = useRef<number | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
      requestRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true");
        videoRef.current.play();
        requestRef.current = requestAnimationFrame(tick);
      }
    } catch (err) {
      toast.error("Could not access camera. Please check permissions.");
      console.error(err);
    }
  }, []);

  const tick = useCallback(() => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.height = video.videoHeight;
      canvas.width = video.videoWidth;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });

        if (code) {
          setResult(code.data);
          stopCamera();
          toast.success("QR Code detected!");
          return; // Stop animation loop
        }
      }
    }
    if (mode === "camera") {
      requestRef.current = requestAnimationFrame(tick);
    }
  }, [mode, stopCamera]);

  useEffect(() => {
    if (mode === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [mode, startCamera, stopCamera]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (ctx) {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: "dontInvert",
          });

          if (code) {
            setResult(code.data);
            toast.success("QR Code detected!");
          } else {
            setResult(null);
            toast.error("No QR Code found in the image.");
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      toast.success("Copied to clipboard!");
    }
  };

  const openLink = () => {
    if (result) {
      // Basic URL check
      if (result.startsWith("http://") || result.startsWith("https://")) {
        window.open(result, "_blank");
      } else {
        toast.error("Result is not a valid URL.");
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex gap-4 mb-6">
        <Button
          variant={mode === "file" ? "default" : "outline"}
          onClick={() => {
            setMode("file");
            setResult(null);
          }}
          className="flex-1"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Image
        </Button>
        <Button
          variant={mode === "camera" ? "default" : "outline"}
          onClick={() => {
            setMode("camera");
            setResult(null);
          }}
          className="flex-1"
        >
          <Camera className="w-4 h-4 mr-2" />
          Scan via Camera
        </Button>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
        {mode === "file" && (
          <div className="w-full flex flex-col items-center justify-center">
            <div className="border-2 border-dashed border-border rounded-lg p-12 w-full flex flex-col items-center text-center cursor-pointer hover:bg-secondary/50 transition-colors relative">
              <Upload className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">Click or drag image to scan</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Supports PNG, JPG, JPEG
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>
        )}

        {mode === "camera" && (
          <div className="w-full max-w-md mx-auto aspect-square relative rounded-lg overflow-hidden bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Scanner overlay effect */}
            <div className="absolute inset-0 border-2 border-primary/50 m-8 rounded-lg pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/80 animate-scan"></div>
            </div>
            {!streamRef.current && (
              <div className="absolute inset-0 flex items-center justify-center text-white/50">
                <Camera className="w-8 h-8 animate-pulse" />
              </div>
            )}
          </div>
        )}
      </div>

      {result && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 space-y-4 animate-in slide-in-from-bottom-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            Scan Result
          </h3>
          <div className="p-4 bg-background rounded-md border break-all">
            {result}
          </div>
          <div className="flex gap-3">
            <Button onClick={copyToClipboard} variant="outline" className="flex-1">
              <Copy className="w-4 h-4 mr-2" />
              Copy Text
            </Button>
            {result.startsWith("http") && (
              <Button onClick={openLink} className="flex-1">
                <LinkIcon className="w-4 h-4 mr-2" />
                Open Link
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
