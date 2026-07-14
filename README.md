# QrHive 🐝

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> A modern, professional QR code generator with extensive customization options. Create, customize, and download QR codes for URLs, text, emails, phone numbers, SMS, WiFi credentials, vCards, and images.

![QrHive Preview](./preview.png)

## ✨ Features

- **8 QR Code Types**: URL, Text, Email, Phone, SMS, WiFi, vCard, and Image
- **Full Customization**: Adjust colors, size, background, and add logos
- **Real-time Preview**: Instant visual feedback as you customize
- **Multiple Formats**: Download as PNG, SVG, or JPG
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **TypeScript**: Fully typed for better development experience
- **Fast Generation**: Powered by qrcode.js with high error correction

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/qrhive.git
cd qrhive
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
pnpm build
pnpm start
```

## 🎨 Customization Options

- **QR Code Color**: Choose any color with hex input
- **Background Color**: Customize the background
- **Size Control**: Adjust from 100px to 500px
- **Logo Upload**: Add your logo via URL with size adjustment
- **Error Correction**: High reliability with advanced error correction

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **QR Generation**: qrcode.js
- **Build Tool**: Vite
- **Backend**: Express.js (for production builds)
- **Icons**: Lucide React
- **Routing**: Wouter
- **Notifications**: Sonner

## 📱 Supported QR Types

1. **URL** - Generate QR codes for websites and links
2. **Text** - Plain text content
3. **Email** - Email addresses with optional subject and body
4. **Phone** - Direct dial phone numbers
5. **SMS** - Text messages with recipient number
6. **WiFi** - Network credentials (SSID, password, security type)
7. **vCard** - Digital business cards with contact information
8. **Image** - QR codes containing image URLs

## 🎯 Design Philosophy

QrHive embraces a **Modern Minimalist SaaS** design approach:
- Extreme clarity with zero visual noise
- Functional elegance through generous whitespace
- High contrast for accessibility
- Smooth micro-interactions and transitions
- Professional color palette (Deep Indigo, Cyan accents)

## 🤝 Contributing

We welcome contributions! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [qrcode.js](https://github.com/soldair/node-qrcode) for QR code generation
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Vite](https://vitejs.dev/) for lightning-fast development

---

**Made with ❤️ for the QR code community**