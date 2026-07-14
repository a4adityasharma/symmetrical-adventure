import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QRType } from "@/lib/types";
import { Loader2 } from "lucide-react";

interface QRFormProps {
  type: QRType;
  formData: Record<string, string>;
  onFormDataChange: (data: Record<string, string>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

/**
 * QRForm Component
 * Design: Modern Minimalist SaaS
 * - Clean input fields with subtle borders
 * - Responsive layout with proper spacing
 * - Clear labels and helper text
 * - Smooth transitions on focus
 */
export function QRForm({
  type,
  formData,
  onFormDataChange,
  onGenerate,
  isGenerating,
}: QRFormProps) {
  const updateField = (key: string, value: string) => {
    onFormDataChange({ ...formData, [key]: value });
  };

  const renderFormFields = () => {
    switch (type) {
      case "url":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="url" className="text-sm font-medium">
                Website URL
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com"
                value={formData.url || ""}
                onChange={(e) => updateField("url", e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
        );

      case "text":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="text" className="text-sm font-medium">
                Text Content
              </Label>
              <Textarea
                id="text"
                placeholder="Enter your text here..."
                value={formData.text || ""}
                onChange={(e) => updateField("text", e.target.value)}
                className="mt-1.5 resize-none"
                rows={4}
              />
            </div>
          </div>
        );

      case "email":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={formData.email || ""}
                onChange={(e) => updateField("email", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="subject" className="text-sm font-medium">
                Subject (Optional)
              </Label>
              <Input
                id="subject"
                type="text"
                placeholder="Email subject"
                value={formData.subject || ""}
                onChange={(e) => updateField("subject", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="body" className="text-sm font-medium">
                Message (Optional)
              </Label>
              <Textarea
                id="body"
                placeholder="Email body"
                value={formData.body || ""}
                onChange={(e) => updateField("body", e.target.value)}
                className="mt-1.5 resize-none"
                rows={3}
              />
            </div>
          </div>
        );

      case "phone":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="phone" className="text-sm font-medium">
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone || ""}
                onChange={(e) => updateField("phone", e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
        );

      case "sms":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="sms-phone" className="text-sm font-medium">
                Phone Number
              </Label>
              <Input
                id="sms-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone || ""}
                onChange={(e) => updateField("phone", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="message" className="text-sm font-medium">
                Message (Optional)
              </Label>
              <Textarea
                id="message"
                placeholder="SMS message"
                value={formData.message || ""}
                onChange={(e) => updateField("message", e.target.value)}
                className="mt-1.5 resize-none"
                rows={3}
              />
            </div>
          </div>
        );

      case "wifi":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="ssid" className="text-sm font-medium">
                Network Name (SSID)
              </Label>
              <Input
                id="ssid"
                type="text"
                placeholder="WiFi network name"
                value={formData.ssid || ""}
                onChange={(e) => updateField("ssid", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="WiFi password"
                value={formData.password || ""}
                onChange={(e) => updateField("password", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="security" className="text-sm font-medium">
                Security Type
              </Label>
              <Select
                value={formData.security || "WPA"}
                onValueChange={(value) => updateField("security", value)}
              >
                <SelectTrigger id="security" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="WPA">WPA/WPA2</SelectItem>
                  <SelectItem value="WEP">WEP</SelectItem>
                  <SelectItem value="nopass">No Password</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="hidden"
                type="checkbox"
                checked={formData.hidden === "true"}
                onChange={(e) => updateField("hidden", e.target.checked ? "true" : "false")}
                className="rounded"
              />
              <Label htmlFor="hidden" className="text-sm font-medium cursor-pointer">
                Hidden Network
              </Label>
            </div>
          </div>
        );

      case "vcard":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name || ""}
                onChange={(e) => updateField("name", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="vcard-phone" className="text-sm font-medium">
                Phone Number
              </Label>
              <Input
                id="vcard-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone || ""}
                onChange={(e) => updateField("phone", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="vcard-email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="vcard-email"
                type="email"
                placeholder="user@example.com"
                value={formData.email || ""}
                onChange={(e) => updateField("email", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="organization" className="text-sm font-medium">
                Organization (Optional)
              </Label>
              <Input
                id="organization"
                type="text"
                placeholder="Company name"
                value={formData.organization || ""}
                onChange={(e) => updateField("organization", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="website" className="text-sm font-medium">
                Website (Optional)
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://example.com"
                value={formData.website || ""}
                onChange={(e) => updateField("website", e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
        );

      case "image":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="imageUrl" className="text-sm font-medium">
                Image URL
              </Label>
              <Input
                id="imageUrl"
                type="url"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl || ""}
                onChange={(e) => updateField("imageUrl", e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {renderFormFields()}
      <Button
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full h-11 font-semibold"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          "Generate QR Code"
        )}
      </Button>
    </div>
  );
}
