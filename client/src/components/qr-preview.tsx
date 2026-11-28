import { useState, useEffect, useRef } from "react";
import { Download, Copy, RotateCcw, Maximize2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { QRGenerator } from "@/lib/qr-generator";
import { WiFiConfig, QRCustomization } from "@/types/wifi-config";
import { trackEvent } from "@/lib/analytics";

interface QRPreviewProps {
  wifiConfig: WiFiConfig;
  customization: QRCustomization;
  logoDataUrl?: string;
}

export function QRPreview({ wifiConfig, customization, logoDataUrl }: QRPreviewProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const requestId = useRef(0);
  const { toast } = useToast();

  useEffect(() => {
    generateQRCode();
  }, [wifiConfig, customization, logoDataUrl]);

  const generateQRCode = async () => {
    const id = ++requestId.current;
    setQrDataUrl("");
    if (!wifiConfig.ssid) {
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    try {
      const wifiString = QRGenerator.generateWiFiString(wifiConfig);
      const qrUrl = await QRGenerator.generateQRCode(wifiString, customization, logoDataUrl);
      if (id !== requestId.current) return;
      setQrDataUrl(qrUrl);
      
      // Track QR code generation
      trackEvent('qr_generate', 'engagement', 'wifi_qr_code');
    } catch (error) {
      if (id !== requestId.current) return;
      console.error("Error generating QR code:", error);
      toast({
        title: "Error",
        description: "Failed to generate QR code. Please try again.",
        variant: "destructive",
      });
    } finally {
      if (id === requestId.current) setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;

    const filename = `wifi-qr-${wifiConfig.ssid}-${customization.size}x${customization.size}.${customization.format}`;
    QRGenerator.downloadQRCode(qrDataUrl, filename);
    
    // Track download event
    trackEvent('download', 'engagement', 'qr_code_download');
    
    toast({
      title: "Downloaded",
      description: "QR code downloaded successfully!",
    });
  };

  const handleCopy = async () => {
    if (!qrDataUrl) return;

    try {
      await QRGenerator.copyQRCodeToClipboard(qrDataUrl);
      
      // Track copy event
      trackEvent('copy', 'engagement', 'qr_code_copy');
      
      toast({
        title: "Copied",
        description: "QR code copied to clipboard!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy QR code to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleFullscreen = () => {
    if (!qrDataUrl) return;
    
    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.opener = null;
      newWindow.document.title = `WiFi QR Code - ${wifiConfig.ssid}`;
      newWindow.document.body.style.cssText = 'margin:0;padding:20px;background:#000;display:flex;justify-content:center;align-items:center;min-height:90vh;';
      const img = newWindow.document.createElement('img');
      img.src = qrDataUrl;
      img.alt = 'WiFi QR Code';
      img.style.cssText = 'max-width:100%;max-height:90vh;border-radius:10px';
      newWindow.document.body.appendChild(img);
    }
  };

  return (
    <div className="glow-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="text-primary text-2xl mr-3">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path d="M3,11H5V13H3V11M11,5H13V9H11V5M9,11H13V15H9V11M15,11H17V13H15V11M19,11H21V13H19V11M5,7H9V11H5V7M11,3H13V5H11V3M19,3H21V5H19V3M19,5H21V9H19V5M19,15H21V19H19V15M5,15H7V17H5V15M3,15H5V17H3V15M5,19H9V21H5V19M15,19H19V21H15V19M9,15H11V17H9V15M15,13H17V15H15V13M15,3H19V7H15V3M3,3H7V7H3V3Z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold">QR Code Preview</h3>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={generateQRCode}
            title="Refresh QR Code"
            data-testid="button-refresh-qr"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFullscreen}
            disabled={!qrDataUrl}
            title="Fullscreen Preview"
            data-testid="button-fullscreen-qr"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="qr-preview aspect-square rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
        {isGenerating ? (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="animate-spin h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Generating QR Code...</p>
            </div>
          </div>
        ) : qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt="WiFi QR Code"
            className="w-64 h-64 object-contain rounded-lg"
            data-testid="img-qr-code"
          />
        ) : (
          <div className="text-center text-muted-foreground">
            <div className="text-4xl mb-2">
              <svg viewBox="0 0 24 24" className="w-16 h-16 mx-auto fill-current">
                <path d="M3,11H5V13H3V11M11,5H13V9H11V5M9,11H13V15H9V11M15,11H17V13H15V11M19,11H21V13H19V11M5,7H9V11H5V7M11,3H13V5H11V3M19,3H21V5H19V3M19,5H21V9H19V5M19,15H21V19H19V15M5,15H7V17H5V15M3,15H5V17H3V15M5,19H9V21H5V19M15,19H19V21H15V19M9,15H11V17H9V15M15,13H17V15H15V13M15,3H19V7H15V3M3,3H7V7H3V3Z" />
              </svg>
            </div>
            <p className="text-sm">QR Code will appear here</p>
            <p className="text-xs mt-1">Enter WiFi details to generate</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button
          className="tech-button"
          onClick={handleDownload}
          disabled={!qrDataUrl}
          data-testid="button-download-qr"
        >
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
        <Button
          variant="outline"
          onClick={handleCopy}
          disabled={!qrDataUrl}
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          data-testid="button-copy-qr"
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy
        </Button>
      </div>
    </div>
  );
}
