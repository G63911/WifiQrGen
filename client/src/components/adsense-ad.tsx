import { useEffect } from "react";

// Declare global AdSense interface
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

interface AdSenseAdProps {
  slot: string;
  adName: string;
  className?: string;
}

export function AdSenseAd({ slot, adName, className = "" }: AdSenseAdProps) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className={`w-full ${className}`}>
      {/* Google AdSense: {adName} */}
      <ins 
        className="adsbygoogle"
        style={{ display: 'block', marginTop: '12px' }}
        data-ad-client="ca-pub-4583337710878674"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}