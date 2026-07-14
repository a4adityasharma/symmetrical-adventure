import { useState, useCallback } from "react";
import { toast } from "sonner";
import { QRTypeSelector } from "@/components/QRTypeSelector";
import { QRForm } from "@/components/QRForm";
import { QRCustomizer } from "@/components/QRCustomizer";
import { QRDisplay } from "@/components/QRDisplay";
import { Button } from "@/components/ui/button";
import { QRType } from "@/lib/types";
import {
  formatQRData,
  generateQRCode,
  generateQRCodeSVG,
  downloadQRCode,
} from "@/lib/qrGenerator";
import { Menu, X, QrCode, ScanLine } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QRScanner } from "@/components/QRScanner";

/**
 * Home Page - QR Code Generator
 * Design: Modern Minimalist SaaS
 * - Clean hero section with gradient background
 * - Responsive grid layout for type selection
 * - Form and customization in organized sections
 * - Smooth animations and transitions
 */
export default function Home() {
  const [selectedType, setSelectedType] = useState<QRType | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [qrColor, setQRColor] = useState("#4F46E5");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [size, setSize] = useState(300);
  const [logoUrl, setLogoUrl] = useState("");
  const [logoSize, setLogoSize] = useState(20);
  const [generatedQR, setGeneratedQR] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGenerateQR = useCallback(async () => {
    if (!selectedType) {
      toast.error("Please select a QR code type");
      return;
    }

    try {
      setIsGenerating(true);
      const qrData = formatQRData(selectedType, formData);

      if (!qrData) {
        toast.error("Please fill in all required fields");
        return;
      }

      const qrDataUrl = await generateQRCode(qrData, {
        qrColor,
        bgColor,
        size,
        errorCorrection: "H",
      });

      setGeneratedQR(qrDataUrl);
      toast.success("QR code generated successfully!");
    } catch (error) {
      toast.error("Failed to generate QR code");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  }, [selectedType, formData, qrColor, bgColor, size]);

  const handleDownload = useCallback(
    async (format: "png" | "jpg" | "svg") => {
      if (!generatedQR) return;

      try {
        if (format === "svg") {
          const svgString = await generateQRCodeSVG(
            formatQRData(selectedType!, formData),
            {
              qrColor,
              bgColor,
              size,
            }
          );

          const blob = new Blob([svgString], { type: "image/svg+xml" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `qr-code.svg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        } else {
          // Convert PNG to JPG if needed
          if (format === "jpg") {
            const canvas = document.createElement("canvas");
            const img = new Image();
            img.onload = () => {
              canvas.width = img.width;
              canvas.height = img.height;
              const ctx = canvas.getContext("2d");
              if (ctx) {
                ctx.fillStyle = bgColor;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
                canvas.toBlob(
                  (blob) => {
                    if (blob) {
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.href = url;
                      link.download = `qr-code.jpg`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      URL.revokeObjectURL(url);
                    }
                  },
                  "image/jpeg",
                  0.95
                );
              }
            };
            img.src = generatedQR;
          } else {
            // Download as PNG
            await downloadQRCode(generatedQR, "png", "qr-code");
          }
        }
        toast.success(`QR code downloaded as ${format.toUpperCase()}`);
      } catch (error) {
        toast.error(`Failed to download QR code as ${format}`);
        console.error(error);
      }
    },
    [generatedQR, selectedType, formData, qrColor, bgColor, size]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">QR</span>
            </div>
            <h1 className="text-xl font-bold text-foreground hidden sm:block">
              QR Generator
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#generator"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Generator
            </a>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663411970638/X2znZwaLjEbPQzW67kbExR/qr-hero-background-UbCBn8JzRPHJQw9d5pd8WX.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Generate QR Codes Instantly
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Create professional QR codes for URLs, text, emails, WiFi, and more.
              Customize colors, size, and download in multiple formats.
            </p>
            <Button
              size="lg"
              onClick={() => {
                document
                  .getElementById("generator")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 px-8 font-semibold"
            >
              Start Generating
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-16 bg-secondary">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Powerful Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Multiple QR Types</h3>
              <p className="text-muted-foreground text-sm">
                Support for URLs, text, emails, phone numbers, WiFi, vCards, and more.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Full Customization</h3>
              <p className="text-muted-foreground text-sm">
                Customize colors, size, and add logos to match your brand.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📥</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Multiple Formats</h3>
              <p className="text-muted-foreground text-sm">
                Download as PNG, SVG, or JPG with one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Section */}
      <section id="generator" className="py-12 md:py-16">
        <div className="container">
          <Tabs defaultValue="generate" className="w-full">
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
                QR Code Tools
              </h2>
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="generate" className="flex items-center gap-2">
                  <QrCode className="w-4 h-4" />
                  Generate
                </TabsTrigger>
                <TabsTrigger value="scan" className="flex items-center gap-2">
                  <ScanLine className="w-4 h-4" />
                  Scan
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="generate" className="space-y-12">
              {/* QR Type Selector */}
              <div>
                <h3 className="text-lg font-semibold mb-6">Select QR Code Type</h3>
                <QRTypeSelector
                  selectedType={selectedType}
                  onSelectType={setSelectedType}
                />
              </div>

              {/* Main Content Grid */}
              {selectedType && (
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left Column - Form */}
                  <div className="lg:col-span-2 space-y-8">
                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h3 className="text-lg font-semibold mb-6">Enter Details</h3>
                      <QRForm
                        type={selectedType}
                        formData={formData}
                        onFormDataChange={setFormData}
                        onGenerate={handleGenerateQR}
                        isGenerating={isGenerating}
                      />
                    </div>

                    {/* QR Display */}
                    {generatedQR && (
                      <div>
                        <h3 className="text-lg font-semibold mb-6">Your QR Code</h3>
                        <QRDisplay
                          qrCode={generatedQR}
                          onRegenerate={handleGenerateQR}
                          onDownload={handleDownload}
                          isLoading={isGenerating}
                        />
                      </div>
                    )}
                  </div>

                  {/* Right Column - Customizer */}
                  <div>
                    <QRCustomizer
                      qrColor={qrColor}
                      bgColor={bgColor}
                      size={size}
                      logoUrl={logoUrl}
                      logoSize={logoSize}
                      onQRColorChange={setQRColor}
                      onBgColorChange={setBgColor}
                      onSizeChange={setSize}
                      onLogoUrlChange={setLogoUrl}
                      onLogoSizeChange={setLogoSize}
                    />
                  </div>
                </div>
              )}

              {!selectedType && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    Select a QR code type above to get started
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="scan">
              <QRScanner />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground">QR Code Generator</h3>
              <p className="text-sm text-muted-foreground">
                Create professional QR codes instantly
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 QR Code Generator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
