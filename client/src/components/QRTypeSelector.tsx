import { Button } from "@/components/ui/button";
import { QRType } from "@/lib/types";
import {
  Link,
  FileText,
  Image,
  Mail,
  Phone,
  Wifi,
  Contact,
  Type,
} from "lucide-react";

interface QRTypeSelectorProps {
  selectedType: QRType | null;
  onSelectType: (type: QRType) => void;
}

const QR_TYPES: Array<{
  id: QRType;
  label: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    id: "url",
    label: "URL",
    description: "Website or link",
    icon: <Link className="w-6 h-6" />,
  },
  {
    id: "text",
    label: "Text",
    description: "Plain text",
    icon: <Type className="w-6 h-6" />,
  },
  {
    id: "email",
    label: "Email",
    description: "Email address",
    icon: <Mail className="w-6 h-6" />,
  },
  {
    id: "phone",
    label: "Phone",
    description: "Phone number",
    icon: <Phone className="w-6 h-6" />,
  },
  {
    id: "wifi",
    label: "WiFi",
    description: "WiFi credentials",
    icon: <Wifi className="w-6 h-6" />,
  },
  {
    id: "vcard",
    label: "Contact",
    description: "vCard contact",
    icon: <Contact className="w-6 h-6" />,
  },
  {
    id: "sms",
    label: "SMS",
    description: "Text message",
    icon: <FileText className="w-6 h-6" />,
  },
  {
    id: "image",
    label: "Image",
    description: "Image URL",
    icon: <Image className="w-6 h-6" />,
  },
];

/**
 * QRTypeSelector Component
 * Design: Modern Minimalist SaaS
 * - Grid layout with hover elevation effects
 * - Smooth transitions (200ms cubic-bezier)
 * - Clear visual feedback for selected state
 * - Accessible keyboard navigation
 */
export function QRTypeSelector({
  selectedType,
  onSelectType,
}: QRTypeSelectorProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {QR_TYPES.map((type) => (
          <Button
            key={type.id}
            onClick={() => onSelectType(type.id)}
            variant={selectedType === type.id ? "default" : "outline"}
            className={`
              h-auto py-4 px-3 flex flex-col items-center justify-center gap-2
              transition-all duration-200 ease-out
              ${
                selectedType === type.id
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "hover:shadow-md hover:scale-102 border-border"
              }
            `}
          >
            <div
              className={`
              transition-colors duration-200
              ${selectedType === type.id ? "text-primary-foreground" : "text-primary"}
            `}
            >
              {type.icon}
            </div>
            <div className="text-center">
              <div className="font-semibold text-sm">{type.label}</div>
              <div className="text-xs opacity-70">{type.description}</div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
