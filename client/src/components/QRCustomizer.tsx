import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface QRCustomizerProps {
  qrColor: string;
  bgColor: string;
  size: number;
  logoUrl: string;
  logoSize: number;
  onQRColorChange: (color: string) => void;
  onBgColorChange: (color: string) => void;
  onSizeChange: (size: number) => void;
  onLogoUrlChange: (url: string) => void;
  onLogoSizeChange: (size: number) => void;
}

/**
 * QRCustomizer Component
 * Design: Modern Minimalist SaaS
 * - Clean customization panel with clear sections
 * - Color pickers for QR and background colors
 * - Size slider with visual feedback
 * - Logo upload option
 */
export function QRCustomizer({
  qrColor,
  bgColor,
  size,
  logoUrl,
  logoSize,
  onQRColorChange,
  onBgColorChange,
  onSizeChange,
  onLogoUrlChange,
  onLogoSizeChange,
}: QRCustomizerProps) {
  return (
    <div className="space-y-6 p-6 bg-card rounded-lg border border-border">
      <h3 className="font-semibold text-lg">Customization</h3>

      {/* QR Code Color */}
      <div className="space-y-3">
        <Label htmlFor="qr-color" className="text-sm font-medium">
          QR Code Color
        </Label>
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              id="qr-color"
              type="color"
              value={qrColor}
              onChange={(e) => onQRColorChange(e.target.value)}
              className="h-10 cursor-pointer"
            />
          </div>
          <Input
            type="text"
            value={qrColor}
            onChange={(e) => onQRColorChange(e.target.value)}
            className="flex-1"
            placeholder="#4F46E5"
          />
        </div>
      </div>

      {/* Background Color */}
      <div className="space-y-3">
        <Label htmlFor="bg-color" className="text-sm font-medium">
          Background Color
        </Label>
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              id="bg-color"
              type="color"
              value={bgColor}
              onChange={(e) => onBgColorChange(e.target.value)}
              className="h-10 cursor-pointer"
            />
          </div>
          <Input
            type="text"
            value={bgColor}
            onChange={(e) => onBgColorChange(e.target.value)}
            className="flex-1"
            placeholder="#FFFFFF"
          />
        </div>
      </div>

      {/* QR Code Size */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label htmlFor="size-slider" className="text-sm font-medium">
            QR Code Size
          </Label>
          <span className="text-sm font-semibold text-primary">{size}px</span>
        </div>
        <Slider
          id="size-slider"
          min={100}
          max={500}
          step={10}
          value={[size]}
          onValueChange={(value) => onSizeChange(value[0])}
          className="w-full"
        />
      </div>

      {/* Logo URL */}
      <div className="space-y-3">
        <Label htmlFor="logo-url" className="text-sm font-medium">
          Logo URL (Optional)
        </Label>
        <Input
          id="logo-url"
          type="url"
          placeholder="https://example.com/logo.png"
          value={logoUrl}
          onChange={(e) => onLogoUrlChange(e.target.value)}
        />
      </div>

      {/* Logo Size */}
      {logoUrl && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label htmlFor="logo-size-slider" className="text-sm font-medium">
              Logo Size
            </Label>
            <span className="text-sm font-semibold text-primary">{logoSize}%</span>
          </div>
          <Slider
            id="logo-size-slider"
            min={10}
            max={40}
            step={5}
            value={[logoSize]}
            onValueChange={(value) => onLogoSizeChange(value[0])}
            className="w-full"
          />
        </div>
      )}

      {/* Download Format Info */}
      <div className="p-3 bg-secondary rounded-md border border-border">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold">Download formats:</span> PNG, SVG, and JPG are available after generation.
        </p>
      </div>
    </div>
  );
}
