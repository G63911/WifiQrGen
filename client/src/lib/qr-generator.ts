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
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable');
    const { size, margin, foregroundColor, backgroundColor, format } = customization;
    const options = {
      errorCorrectionLevel: logoDataUrl ? 'H' as const : customization.errorCorrection,
      margin, color: { dark: foregroundColor, light: backgroundColor }, width: size,
    };
    const loadImage = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image could not be loaded'));
      img.src = src;
    });
    const logo = logoDataUrl ? await loadImage(logoDataUrl) : undefined;
    const logoSize = size * Math.min(customization.logoSize, 20) / 100;
    const pos = (size - logoSize) / 2;
    if (format === 'svg') {
      const source = await QRCode.toString(wifiString, {...options, type: 'svg'});
      if (!logo) return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
      // Use a nested vector QR and a locally rasterized logo; no external image references.
      const logoCanvas = document.createElement('canvas');
      logoCanvas.width = logoCanvas.height = Math.ceil(logoSize);
      const logoCtx = logoCanvas.getContext('2d');
      if (!logoCtx) throw new Error('Canvas is unavailable');
      const ratio = Math.min(logoSize / logo.width, logoSize / logo.height);
      const w = logo.width * ratio, h = logo.height * ratio;
      logoCtx.drawImage(logo, (logoSize-w)/2, (logoSize-h)/2, w, h);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
      svg.setAttribute('width',String(size)); svg.setAttribute('height',String(size));
      svg.setAttribute('viewBox',`0 0 ${size} ${size}`);
      const inner = new DOMParser().parseFromString(source,'image/svg+xml').documentElement;
      inner.setAttribute('width',String(size)); inner.setAttribute('height',String(size));
      svg.appendChild(document.importNode(inner,true));
      const circle = document.createElementNS(svg.namespaceURI,'circle');
      circle.setAttribute('cx',String(size/2)); circle.setAttribute('cy',String(size/2));
      circle.setAttribute('r',String(logoSize/2+5)); circle.setAttribute('fill',backgroundColor);
      svg.appendChild(circle);
      const image = document.createElementNS(svg.namespaceURI,'image');
      image.setAttribute('x',String(pos)); image.setAttribute('y',String(pos));
      image.setAttribute('width',String(logoSize)); image.setAttribute('height',String(logoSize));
      image.setAttribute('href',logoCanvas.toDataURL('image/png')); svg.appendChild(image);
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    }
    const qr = await loadImage(await QRCode.toDataURL(wifiString, {...options, type:'image/png'}));
    canvas.width = canvas.height = size;
    ctx.fillStyle = backgroundColor; ctx.fillRect(0,0,size,size);
    ctx.imageSmoothingEnabled = false; ctx.drawImage(qr,0,0,size,size);
    if (logo) {
      ctx.fillStyle = backgroundColor; ctx.beginPath();
      ctx.arc(size/2,size/2,logoSize/2+5,0,Math.PI*2); ctx.fill();
      const ratio = Math.min(logoSize/logo.width,logoSize/logo.height);
      const w=logo.width*ratio,h=logo.height*ratio;
      ctx.imageSmoothingEnabled=true; ctx.drawImage(logo,(size-w)/2,(size-h)/2,w,h);
    }
    return canvas.toDataURL(format === 'jpg' ? 'image/jpeg' : 'image/png',0.95);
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
      let blob = await response.blob();
      if (blob.type !== 'image/png') {
        const img = new Image();
        await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=reject;img.src=dataUrl;});
        const canvas=document.createElement('canvas'); canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
        const ctx=canvas.getContext('2d'); if(!ctx) throw new Error('Canvas unavailable');ctx.drawImage(img,0,0);
        blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG conversion failed')),'image/png'));
      }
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
