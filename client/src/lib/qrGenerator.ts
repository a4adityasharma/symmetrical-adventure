/**
 * QR Code Generation Utilities
 * Uses qrcode.js library for QR code generation
 */

import QRCode from "qrcode";
import { QRType } from "./types";

/**
 * Format data based on QR type
 */
export function formatQRData(type: QRType, data: Record<string, string>): string {
  switch (type) {
    case "url":
      return data.url || "";

    case "text":
      return data.text || "";

    case "email":
      return `mailto:${data.email}${data.subject ? `?subject=${encodeURIComponent(data.subject)}` : ""}${data.body ? `&body=${encodeURIComponent(data.body)}` : ""}`;

    case "phone":
      return `tel:${data.phone}`;

    case "sms":
      return `smsto:${data.phone}${data.message ? `:${data.message}` : ""}`;

    case "wifi":
      const ssid = data.ssid || "";
      const password = data.password || "";
      const security = data.security || "WPA";
      const hidden = data.hidden === "true" ? "true" : "false";
      return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden};;`;

    case "vcard":
      const vcard = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${data.name || ""}`,
        `TEL:${data.phone || ""}`,
        `EMAIL:${data.email || ""}`,
        `ORG:${data.organization || ""}`,
        `URL:${data.website || ""}`,
        "END:VCARD",
      ];
      return vcard.join("\n");

    case "image":
      return data.imageUrl || "";

    default:
      return "";
  }
}

/**
 * Generate QR code as data URL
 */
export async function generateQRCode(
  data: string,
  options: {
    qrColor?: string;
    bgColor?: string;
    size?: number;
    errorCorrection?: "L" | "M" | "Q" | "H";
  } = {}
): Promise<string> {
  const {
    qrColor = "#4F46E5",
    bgColor = "#FFFFFF",
    size = 300,
    errorCorrection = "H",
  } = options;

  try {
    const dataUrl = await QRCode.toDataURL(data, {
      width: size,
      margin: 1,
      color: {
        dark: qrColor,
        light: bgColor,
      },
      errorCorrectionLevel: errorCorrection,
    });
    return dataUrl;
  } catch (error) {
    console.error("Error generating QR code:", error);
    throw new Error("Failed to generate QR code");
  }
}

/**
 * Generate QR code as SVG string
 */
export async function generateQRCodeSVG(
  data: string,
  options: {
    qrColor?: string;
    bgColor?: string;
    size?: number;
    errorCorrection?: "L" | "M" | "Q" | "H";
  } = {}
): Promise<string> {
  const {
    qrColor = "#4F46E5",
    bgColor = "#FFFFFF",
    size = 300,
    errorCorrection = "H",
  } = options;

  try {
    const svgString = await QRCode.toString(data, {
      margin: 1,
      color: {
        dark: qrColor,
        light: bgColor,
      },
      errorCorrectionLevel: errorCorrection,
      type: "svg",
    });
    return svgString;
  } catch (error) {
    console.error("Error generating QR code SVG:", error);
    throw new Error("Failed to generate QR code SVG");
  }
}

/**
 * Download QR code
 */
export async function downloadQRCode(
  dataUrl: string,
  format: "png" | "jpg" | "svg",
  filename: string = "qr-code"
): Promise<void> {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `${filename}.${format}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Copy QR code to clipboard
 */
export async function copyQRCodeToClipboard(dataUrl: string): Promise<void> {
  try {
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    await navigator.clipboard.write([
      new ClipboardItem({
        [blob.type]: blob,
      }),
    ]);
  } catch (error) {
    console.error("Error copying to clipboard:", error);
    throw new Error("Failed to copy QR code to clipboard");
  }
}
