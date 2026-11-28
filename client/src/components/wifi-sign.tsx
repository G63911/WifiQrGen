import { useState, useEffect, useRef } from 'react';
import { Wifi, Printer, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QRGenerator } from '@/lib/qr-generator';
import { trackEvent } from '@/lib/analytics';
import type { WiFiConfig, QRCustomization } from '@/types/wifi-config';

const themes = [
  ['Minimal', '#ffffff', '#172033', '#dce3eb'], ['Cafe', '#f9ecd9', '#663c27', '#b77a4e'],
  ['Hotel', '#fcf6e9', '#594322', '#b39758'], ['Airbnb', '#fff0ee', '#8a3444', '#e89a91'],
  ['Office', '#eaf3ff', '#183d72', '#6995cc'], ['Restaurant', '#fff4e2', '#773729', '#d29a52'],
  ['Botanical', '#edf5e8', '#294e39', '#91ad83'], ['Ocean', '#e0f4f5', '#124a60', '#63b6c3'],
  ['Midnight', '#17243a', '#ffffff', '#7ba1e0'], ['Lavender', '#f2eaff', '#55387c', '#b69ad8'],
  ['Terracotta', '#fae8dd', '#713b2c', '#c78062'], ['Monochrome', '#f2f2f2', '#171717', '#555555'],
] as const;

export function WifiSign({ wifiConfig, customization, logoDataUrl }: {wifiConfig: WiFiConfig; customization: QRCustomization; logoDataUrl?: string}) {
  const [theme, setTheme] = useState(0);
  const [heading, setHeading] = useState('Guest WiFi');
  const [subtitle, setSubtitle] = useState('Scan to connect');
  const [showNetwork, setShowNetwork] = useState(true);
  const [qr, setQr] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, bg, ink, accent] = themes[theme];
  useEffect(() => {
    let current = true;
    setQr(''); setError(''); setBusy(false);
    if (wifiConfig.ssid) QRGenerator.generateQRCode(QRGenerator.generateWiFiString(wifiConfig), {...customization, foregroundColor:'#000000', backgroundColor:'#ffffff', size:768, margin:4, errorCorrection:'H', logoSize:Math.min(customization.logoSize, 15), format:'png'}, logoDataUrl).then(value => {if(current) setQr(value);}).catch(() => {if(current) setError('Could not generate the QR code. Check your WiFi details.');});
    return () => {current = false;};
  }, [wifiConfig, customization, logoDataUrl]);
  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let current = true;
    ctx.fillStyle=bg; ctx.fillRect(0,0,1200,1600);
    ctx.strokeStyle=accent; ctx.lineWidth=8; ctx.strokeRect(55,55,1090,1490);
    ctx.fillStyle=ink; ctx.textAlign='center'; ctx.textBaseline='middle';
    const line = (text:string, y:number, size:number, weight:string) => {ctx.font=`${weight} ${size}px Arial, sans-serif`; ctx.fillText(text,600,y,1000);};
    line('WI-FI',190,36,'600'); line(heading || 'Guest WiFi',320,100,'700'); line(subtitle,430,44,'400');
    ctx.fillStyle='#fff'; ctx.fillRect(216,520,768,768); ctx.fillStyle=ink;
    if (!qr) {line('Enter WiFi details above',900,40,'400'); return;}
    setBusy(true);
    const img=new Image(); img.onload=()=>{if(!current)return;ctx.drawImage(img,216,520,768,768);ctx.fillStyle=ink;if(showNetwork)line(wifiConfig.ssid,1370,46,'600');line('Open your camera and scan',1450,34,'400');setBusy(false);};
    img.onerror=()=>{if(current){setBusy(false);setError('Preview could not load.');}};img.src=qr;
    return ()=>{current=false;};
  },[qr,bg,ink,accent,heading,subtitle,showNetwork,wifiConfig.ssid]);
  const ready=!!qr&&!busy&&!error;
  const download=()=>{if(!ready||!canvas.current)return;QRGenerator.downloadQRCode(canvas.current.toDataURL('image/png'),'wifi-sign.png');trackEvent('sign_download','engagement',name);};
  const print=()=>{if(!ready||!canvas.current)return;const win=window.open('','_blank');if(!win){window.alert('Allow pop-ups to print your sign.');return;}win.opener=null;win.document.title='Print WiFi sign';const style=win.document.createElement('style');style.textContent='@page{margin:10mm}body{margin:0;text-align:center}img{width:auto;max-width:100%;max-height:95vh}@media print{img{max-height:260mm}}';win.document.head.append(style);const img=win.document.createElement('img');img.alt='Printable WiFi sign';img.onload=()=>{win.focus();win.print();};img.src=canvas.current.toDataURL('image/png');win.document.body.append(img);trackEvent('sign_print','engagement',name);};
  return <section id="wifi-sign" className="glow-border rounded-xl p-4 sm:p-8 my-8 scroll-mt-28">
    <div className="mb-6"><p className="text-primary text-sm font-semibold uppercase tracking-widest">Free printable templates</p><h2 className="text-2xl sm:text-3xl font-bold mt-2">Create your WiFi sign</h2><p className="text-muted-foreground mt-2">Turn your WiFi QR code into a ready-to-print sign for your home, cafe, hotel or office. No signup required.</p></div>
    <div className="grid lg:grid-cols-2 gap-8"><div className="space-y-5"><div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{themes.map(([label,back,fore,border],i)=><button key={label} type="button" aria-pressed={theme===i} onClick={()=>{setTheme(i);trackEvent('sign_template_select','engagement',label);}} className={`rounded-lg p-2 border-2 text-xs font-semibold ${theme===i?'border-primary ring-2 ring-primary/30':'border-transparent'}`} style={{background:back,color:fore}}><div className="h-10 flex items-center justify-center"><Wifi size={22} style={{color:fore}}/></div><span className="block border-t pt-1" style={{borderColor:border}}>{label}</span></button>)}</div>
    <label className="block text-sm">Business name or heading<Input className="mt-2" maxLength={60} value={heading} onChange={e=>setHeading(e.target.value)}/></label><label className="block text-sm">Instruction text<Input className="mt-2" maxLength={80} value={subtitle} onChange={e=>setSubtitle(e.target.value)}/></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showNetwork} onChange={e=>setShowNetwork(e.target.checked)}/> Show network name</label><p className="text-xs text-muted-foreground">The sign uses a high-contrast QR code. Anyone who scans it can obtain the WiFi credentials. Use a guest network and test the printed code before sharing.</p></div>
    <div className="flex flex-col items-center gap-3"><canvas ref={canvas} width={1200} height={1600} className="w-full max-w-[330px] rounded-lg shadow-lg" aria-label="WiFi sign preview"/><div className="flex flex-wrap gap-2 justify-center"><Button disabled={!ready} onClick={download}><Download className="mr-2 h-4 w-4"/> Download PNG</Button><Button variant="outline" disabled={!ready} onClick={print}><Printer className="mr-2 h-4 w-4"/> Print / Save PDF</Button></div>{!wifiConfig.ssid&&<p className="text-sm text-muted-foreground">Enter your WiFi network name above to unlock downloads.</p>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}</div></div>
  </section>;
}
