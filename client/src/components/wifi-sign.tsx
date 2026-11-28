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
const designs = Array.from({length:30},(_,i)=>({theme:themes[i%themes.length],name:i<12?themes[i][0]:`${themes[i%12][0]} ${i<24?'Studio':'Classic'}`,layout:Math.floor(i/6)%5}));
const sizes = {'A4':[210,297],'A5':[148,210],'A6':[105,148],'4×6':[101.6,152.4]} as const;

export function WifiSign({ wifiConfig, customization, logoDataUrl, initialMode="" }: {wifiConfig: WiFiConfig; customization: QRCustomization; logoDataUrl?: string;initialMode?:string}) {
  const [theme, setTheme] = useState(0);
  const [mode,setMode]=useState(initialMode || 'sign');
  const [paper,setPaper]=useState<keyof typeof sizes>('A4');
  const [heading, setHeading] = useState('Guest WiFi');
  const [subtitle, setSubtitle] = useState('Scan to connect');
  const [showNetwork, setShowNetwork] = useState(true);
  const [qr, setQr] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const {theme:[, bg, ink, accent],name,layout}=designs[theme];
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
    const [pw,ph]=sizes[paper];c.width=1200;c.height=Math.round(1200*ph/pw);
    const W=c.width,H=c.height;
    ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
    const draw=(img:HTMLImageElement|null)=>{
      const card=(x:number,y:number,w:number,h:number,rotate=false)=>{ctx.save();ctx.translate(x+w/2,y+h/2);if(rotate)ctx.rotate(Math.PI);ctx.translate(-w/2,-h/2);ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.strokeStyle=accent;ctx.lineWidth=Math.max(2,w*.006);ctx.strokeRect(w*.035,h*.035,w*.93,h*.93);ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';const line=(v:string,px:number,py:number,sz:number,bold=false)=>{ctx.font=`${bold?'700':'400'} ${sz}px Arial`;ctx.fillStyle=ink;ctx.fillText(v,px,py,w*.88);};
      if(layout===1){ctx.fillStyle=accent;ctx.fillRect(w*.04,h*.04,w*.92,h*.15);}if(layout===2){ctx.strokeStyle=accent;ctx.beginPath();ctx.arc(w/2,h/2,Math.min(w,h)*.42,0,Math.PI*2);ctx.stroke();}if(layout===3){ctx.fillStyle=accent;ctx.fillRect(w*.04,h*.04,w*.06,h*.92);}if(layout===4){ctx.strokeStyle=accent;ctx.strokeRect(w*.07,h*.07,w*.86,h*.86);}
      const q=Math.min(w*.65,h*.53);const qx=(w-q)/2,qy=h*.36;line('WI-FI',w/2,h*.12,w*.045,true);line(heading||'Guest WiFi',w/2,h*.23,w*.075,true);line(subtitle,w/2,h*.31,w*.038);ctx.fillStyle='#fff';ctx.fillRect(qx,qy,q,q);if(img){ctx.imageSmoothingEnabled=false;ctx.drawImage(img,qx,qy,q,q);}else{line('Enter network details',w/2,qy+q/2,w*.035);}if(showNetwork)line(wifiConfig.ssid,w/2,h*.91,w*.034,true);ctx.restore();};
      const m=30;if(mode==='stickers'){const w=(W-3*m)/2,h=(H-4*m)/3;for(let i=0;i<6;i++)card(m+(i%2)*(w+m),m+Math.floor(i/2)*(h+m),w,h);}else if(mode==='tent'){const h=(H-2*m)/2;card(m,m,W-2*m,h,true);card(m,m+h,W-2*m,h);ctx.strokeStyle='#555';ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(0,H/2);ctx.lineTo(W,H/2);ctx.stroke();ctx.setLineDash([]);}else if(mode==='card'){card(m,m,W-2*m,Math.min(H-2*m,(W-2*m)*.65));}else card(m,m,W-2*m,H-2*m);
    };draw(null);if(!qr)return;setBusy(true);const img=new Image();img.onload=()=>{if(current){draw(img);setBusy(false);}};img.onerror=()=>{if(current){setError('Preview could not load.');setBusy(false);}};img.src=qr;
    return ()=>{current=false;};
  },[qr,bg,ink,accent,heading,subtitle,showNetwork,wifiConfig.ssid,mode,paper,layout]);
  const ready=!!qr&&!busy&&!error;
  const download=()=>{if(!ready||!canvas.current)return;QRGenerator.downloadQRCode(canvas.current.toDataURL('image/png'),'wifi-sign.png');trackEvent('sign_download','engagement',name);};
  const print=()=>{if(!ready||!canvas.current)return;const win=window.open('','_blank');if(!win){window.alert('Allow pop-ups to print your sign.');return;}win.opener=null;win.document.title='Print WiFi sign';const style=win.document.createElement('style');style.textContent=`@page{size:${sizes[paper][0]}mm ${sizes[paper][1]}mm;margin:0}body{margin:0;text-align:center}img{display:block;width:100%;height:auto}@media print{img{width:${sizes[paper][0]}mm;max-height:${sizes[paper][1]}mm}}`;win.document.head.append(style);const img=win.document.createElement('img');img.alt='Printable WiFi sign';img.onload=()=>{win.focus();win.print();};img.src=canvas.current.toDataURL('image/png');win.document.body.append(img);trackEvent('sign_print','engagement',name);};
  return <section id="wifi-sign" className="glow-border rounded-xl p-4 sm:p-8 my-8 scroll-mt-28">
    <div className="mb-6"><p className="text-primary text-sm font-semibold uppercase tracking-widest">Free printable templates</p><h2 className="text-2xl sm:text-3xl font-bold mt-2">Create your WiFi sign</h2><p className="text-muted-foreground mt-2">Turn your WiFi QR code into a ready-to-print sign for your home, cafe, hotel or office. No signup required.</p></div>
    <div className="grid lg:grid-cols-2 gap-8"><div className="space-y-5"><div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{designs.map(({theme:[,back,fore,border],name:label,layout:tileLayout},i)=><button key={label} type="button" aria-pressed={theme===i} onClick={()=>{setTheme(i);trackEvent('sign_template_select','engagement',label);}} className={`rounded-lg p-2 border-2 text-xs font-semibold ${theme===i?'border-primary ring-2 ring-primary/30':'border-transparent'}`} style={{background:back,color:fore}}><div className="h-24 flex flex-col items-center justify-center gap-1"><span className="text-[9px] uppercase tracking-wider">Guest WiFi</span><div style={{border:`${tileLayout===4?4:1}px ${tileLayout===2?"dashed":"solid"} ${border}`,borderRadius:tileLayout===2?"50%":4,padding:4}}><Wifi size={22} style={{color:fore}}/></div><span className="text-[8px]">Scan to connect</span></div><span className="block border-t pt-1" style={{borderColor:border}}>{label}</span></button>)}</div>
    <div className="grid grid-cols-2 gap-3"><label>Layout<select className="tech-input block w-full rounded p-2" value={mode} onChange={e=>setMode(e.target.value)}><option value="sign">Welcome sign</option><option value="tent">Folded table tent</option><option value="stickers">6-label sheet</option><option value="card">Business card layout</option></select></label><label>Paper size<select className="tech-input block w-full rounded p-2" value={paper} onChange={e=>setPaper(e.target.value as keyof typeof sizes)}>{Object.keys(sizes).map(k=><option key={k}>{k}</option>)}</select></label></div><label className="block text-sm">Business name or heading<Input className="mt-2" maxLength={60} value={heading} onChange={e=>setHeading(e.target.value)}/></label><label className="block text-sm">Instruction text<Input className="mt-2" maxLength={80} value={subtitle} onChange={e=>setSubtitle(e.target.value)}/></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showNetwork} onChange={e=>setShowNetwork(e.target.checked)}/> Show network name</label><p className="text-xs text-muted-foreground">The sign uses a high-contrast QR code. Anyone who scans it can obtain the WiFi credentials. Use a guest network and test the printed code before sharing.</p></div>
    <div className="flex flex-col items-center gap-3"><canvas ref={canvas} width={1200} height={1600} className="w-full max-w-[330px] rounded-lg shadow-lg" aria-label="WiFi sign preview"/><div className="flex flex-wrap gap-2 justify-center"><Button disabled={!ready} onClick={download}><Download className="mr-2 h-4 w-4"/> Download PNG</Button><Button variant="outline" disabled={!ready} onClick={print}><Printer className="mr-2 h-4 w-4"/> Print / Save PDF</Button></div>{!wifiConfig.ssid&&<p className="text-sm text-muted-foreground">Enter your WiFi network name above to unlock downloads.</p>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}</div></div>
  </section>;
}
