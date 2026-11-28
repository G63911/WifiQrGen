import {ToolLinks, LanguageGuide} from "@/components/toolkit";
import { WifiSign } from "@/components/wifi-sign";
import { useState } from "react";
import { Header } from "@/components/header";
import { WiFiConfigForm } from "@/components/wifi-config-form";
import { QRPreview } from "@/components/qr-preview";
import { CustomizationPanel } from "@/components/customization-panel";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { WiFiConfig, QRCustomization } from "@/types/wifi-config";

export default function Home({signMode="", title, description}: {signMode?:string;title?:string;description?:string} = {}) {
  const [wifiConfig, setWifiConfig] = useState<WiFiConfig>({
    ssid: "",
    password: "",
    security: "WPA",
    hidden: false,
  });

  const [customization, setCustomization] = useState<QRCustomization>({
    foregroundColor: "#000000",
    backgroundColor: "#ffffff",
    size: 512,
    logoSize: 15,
    errorCorrection: "M",
    margin: 4,
    format: "png",
  });

  const [logoDataUrl, setLogoDataUrl] = useState<string>();

  const handleWifiConfigChange = (config: WiFiConfig) => {
    setWifiConfig(config);
  };

  const handleCustomizationChange = (newCustomization: QRCustomization) => {
    setCustomization(newCustomization);
  };

  const handleLogoChange = (dataUrl: string | undefined) => {
    setLogoDataUrl(dataUrl);
  };

  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-6 mb-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent ">
              {title || "Free WiFi QR Code Generator"}
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {description || "Create a WiFi QR code, customize it and print a sign in seconds. Free, no signup or watermark."}
            </p>
            <a href="#wifi-sign" className="inline-block mb-6 text-primary underline underline-offset-4">Explore 30 printable WiFi sign designs</a>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center space-x-2 text-primary">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Secure</span>
              </div>
              <div className="flex items-center space-x-2 text-primary">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm0 2h12v11H4V4z" clipRule="evenodd" />
                  <path d="M6 6h8v2H6V6zM6 10h8v2H6v-2zM6 14h4v2H6v-2z" />
                </svg>
                <span>Customizable</span>
              </div>
              <div className="flex items-center space-x-2 text-primary">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <span>Multiple Formats</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Generator Interface */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <WiFiConfigForm
            onConfigChange={handleWifiConfigChange}
            initialConfig={wifiConfig}
          />
          <QRPreview
            wifiConfig={wifiConfig}
            customization={customization}
            logoDataUrl={logoDataUrl}
          />
        </div>

        {/* Customization Panel */}
        <CustomizationPanel
          customization={customization}
          onCustomizationChange={handleCustomizationChange}
          onLogoChange={handleLogoChange}
        />

        <WifiSign initialMode={signMode} wifiConfig={wifiConfig} customization={customization} logoDataUrl={logoDataUrl} />

        {/* Features Section */}
        <ToolLinks />
        <LanguageGuide />
        <FeaturesSection />

        {/* How It Works */}
        <section id="how-it-works" className="py-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How It Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Create professional WiFi QR codes in three simple steps. No technical expertise required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 tech-glow">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Enter WiFi Details</h4>
              <p className="text-muted-foreground">
                Input your network name, password, and security type. All processing happens locally on your device.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4 tech-glow">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Customize Design</h4>
              <p className="text-muted-foreground">
                Choose colors, add your logo, adjust size, and fine-tune settings to match your brand or preferences.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center mx-auto mb-4 tech-glow">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Download & Share</h4>
              <p className="text-muted-foreground">
                Export your QR code in multiple formats and sizes. Print, share, or use digitally however you need.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
