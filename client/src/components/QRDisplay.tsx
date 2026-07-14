import { Button } from "@/components/ui/button";
import { Download, Copy, RotateCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface QRDisplayProps {
  qrCode: string;
  onRegenerate: () => void;
  onDownload: (format: "png" | "jpg" | "svg") => void;
  isLoading?: boolean;
}

/**
 * QRDisplay Component
 * Design: Modern Minimalist SaaS
 * - Clean display area with proper spacing
 * - Download and copy buttons with clear actions
 * - Smooth animations and transitions
 * - Responsive layout for mobile and desktop
 */
export function QRDisplay({
  qrCode,
  onRegenerate,
  onDownload,
  isLoading = false,
}: QRDisplayProps) {
  const [copying, setCopying] = useState(false);

  const handleCopyToClipboard = async () => {
    try {
      setCopying(true);
      const response = await fetch(qrCode);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ]);
      toast.success("QR code copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy QR code");
      console.error(error);
    } finally {
      setCopying(false);
    }
  };

  if (!qrCode) {
    return (
      <div className="flex items-center justify-center h-64 bg-secondary rounded-lg border border-border">
        <div className="text-center">
          <p className="text-muted-foreground">
            Generate a QR code to see it here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* QR Code Display */}
      <div className="flex justify-center p-8 bg-card rounded-lg border border-border">
        <div className="relative">
          <img
            src={qrCode}
            alt="Generated QR Code"
            className="w-full max-w-sm h-auto"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button
          onClick={handleCopyToClipboard}
          disabled={copying}
          variant="outline"
          className="h-10"
        >
          <Copy className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Copy</span>
        </Button>

        <Button
          onClick={() => onDownload("png")}
          variant="outline"
          className="h-10"
        >
          <Download className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">PNG</span>
        </Button>

        <Button
          onClick={() => onDownload("jpg")}
          variant="outline"
          className="h-10"
        >
          <Download className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">JPG</span>
        </Button>

        <Button
          onClick={() => onDownload("svg")}
          variant="outline"
          className="h-10"
        >
          <Download className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">SVG</span>
        </Button>
      </div>

      {/* Regenerate Button */}
      <Button
        onClick={onRegenerate}
        disabled={isLoading}
        variant="secondary"
        className="w-full h-10"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Regenerate
      </Button>
    </div>
  );
}
