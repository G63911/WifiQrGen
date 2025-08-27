import QRCode from 'qrcode';
import { WiFiConfig, QRCustomization } from '@/types/wifi-config';

export class QRGenerator {
  static generateWiFiString(config: WiFiConfig): string {
    const { ssid, password, security, hidden } = config;
    const escapedSSID = ssid.replace(/[;,\\:"]/g, '\\$&');
    const escapedPassword = password ? password.replace(/[;,\\:"]/g, '\\$&') : '';
    
    return `WIFI:T:${security};S:${escapedSSID};P:${escapedPassword};H:${hidden ? 'true' : 'false'};;`;
  }

  static async generateQRCode(
    wifiString: string,
    customization: QRCustomization,
    logoDataUrl?: string
  ): Promise<string> {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    
    const qrOptions = {
      errorCorrectionLevel: customization.errorCorrection,
      type: 'image/png' as const,
      quality: 0.92,
      margin: customization.margin,
      color: {
        dark: customization.foregroundColor,
        light: customization.backgroundColor,
      },
      width: customization.size,
    };

    try {
      const qrDataUrl = await QRCode.toDataURL(wifiString, qrOptions);
      
      // If no logo, return the QR code directly
      if (!logoDataUrl) {
        return qrDataUrl;
      }

      // Load QR code image
      const qrImage = new Image();
      qrImage.src = qrDataUrl;
      
      await new Promise((resolve) => {
        qrImage.onload = resolve;
      });

      // Load logo image
      const logoImage = new Image();
      logoImage.src = logoDataUrl;
      
      await new Promise((resolve) => {
        logoImage.onload = resolve;
      });

      // Set canvas size
      canvas.width = customization.size;
      canvas.height = customization.size;

      // Draw QR code
      ctx.drawImage(qrImage, 0, 0, customization.size, customization.size);

      // Calculate logo size and position
      const logoSizePixels = (customization.size * customization.logoSize) / 100;
      const logoX = (customization.size - logoSizePixels) / 2;
      const logoY = (customization.size - logoSizePixels) / 2;

      // Draw white background circle for logo
      ctx.fillStyle = customization.backgroundColor;
      ctx.beginPath();
      ctx.arc(
        customization.size / 2,
        customization.size / 2,
        logoSizePixels / 2 + 5,
        0,
        2 * Math.PI
      );
      ctx.fill();

      // Draw logo
      ctx.drawImage(logoImage, logoX, logoY, logoSizePixels, logoSizePixels);

      return canvas.toDataURL(`image/${customization.format}`, 0.92);
    } catch (error) {
      console.error('Error generating QR code:', error);
      throw new Error('Failed to generate QR code');
    }
  }

  static downloadQRCode(dataUrl: string, filename: string): void {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  static async copyQRCodeToClipboard(dataUrl: string): Promise<void> {
    try {
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ]);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      throw new Error('Failed to copy QR code to clipboard');
    }
  }

  static fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}
