/**
 * QR Code Generator Types
 * Design: Modern Minimalist SaaS
 */

export type QRType = "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "sms" | "image";

export type DownloadFormat = "png" | "svg" | "jpg";

export interface QRCodeOptions {
  type: QRType;
  data: Record<string, string>;
  qrColor: string;
  bgColor: string;
  size: number;
  logoUrl?: string;
  logoSize?: number;
}

export interface QRGeneratorState {
  selectedType: QRType | null;
  formData: Record<string, string>;
  qrColor: string;
  bgColor: string;
  size: number;
  logoUrl: string;
  logoSize: number;
  generatedQR: string | null;
  isGenerating: boolean;
}
