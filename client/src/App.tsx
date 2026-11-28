import {tools, Utility, ToolLinks} from "@/components/toolkit";
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
import {useLocation} from "wouter";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import Home from "@/pages/home";
import Documentation from "@/pages/documentation";
import Tutorials from "@/pages/tutorials";
import FAQ from "@/pages/faq";
import Contact from "@/pages/contact";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import Security from "@/pages/security";
import NotFound from "@/pages/not-found";

function Router() {
  // Track page views when routes change
  useAnalytics();
  const [location] = useLocation();
  useEffect(()=>{const item=tools.find(t=>'/'+t[0]===location.replace(/\/$/,''));const title=item?item[1]+' | WiFiToQRCode':location==='/'?'Free WiFi QR Code Generator & Printable Signs':'WiFiToQRCode | '+location.slice(1).replace(/-/g,' ');document.title=title;document.querySelector('meta[name="description"]')?.setAttribute('content',item?item[2]:'Free WiFi QR code tools and printable guest signs.');let link=document.querySelector<HTMLLinkElement>('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.append(link);}link.href='https://wifitoqrcode.com'+(location==='/'?location:location.replace(/\/$/,''));},[location]);
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      {tools.map(([path,title,description])=><Route key={path} path={'/'+path}>{()=>['wifi-qr-code-scanner','wifi-qr-code-checker','bulk-wifi-qr-generator','wifi-password-generator'].includes(path)?<><Header/><main className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold mb-3">{title}</h1><p className="text-muted-foreground mb-6">{description}</p><Utility mode={path}/><ToolLinks/></main><Footer/></>:<Home title={title} description={description} signMode={path==='restaurant-wifi-qr-code'?'tent':path==='wifi-sticker-maker'?'stickers':''}/>}</Route>)}
      <Route path="/documentation" component={Documentation} />
      <Route path="/api-reference">{()=> <><Header/><main className="container mx-auto p-8"><h1 className="text-3xl font-bold">API availability</h1><p className="mt-4">The hosted API has been retired. All WiFi QR generation now runs in your browser.</p><ToolLinks/></main><Footer/></>}</Route>
      <Route path="/tutorials" component={Tutorials} />
      <Route path="/faq" component={FAQ} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/security" component={Security} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    initGA();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
