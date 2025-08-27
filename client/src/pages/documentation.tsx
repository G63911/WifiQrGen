import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Documentation
          </h1>
          
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
              <p className="text-muted-foreground mb-4">
                WiFi Generator makes it easy to create secure QR codes for instant WiFi sharing. Follow these simple steps to get started.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Enter WiFi Details</h3>
                  <p className="text-muted-foreground">
                    Input your network name (SSID), password, and select the appropriate security type (WPA, WEP, or Open).
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">2. Customize Your QR Code</h3>
                  <p className="text-muted-foreground">
                    Choose colors, upload your company logo, adjust size settings, and select export format to match your brand.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">3. Download and Share</h3>
                  <p className="text-muted-foreground">
                    Export your QR code in PNG, JPG, or SVG format. Copy to clipboard or download for printing and sharing.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">QR Code Formats</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Badge variant="outline" className="mb-2">PNG</Badge>
                  <p className="text-sm text-muted-foreground">Best for digital use, supports transparency</p>
                </div>
                <div>
                  <Badge variant="outline" className="mb-2">JPG</Badge>
                  <p className="text-sm text-muted-foreground">Smaller file size, ideal for email and web</p>
                </div>
                <div>
                  <Badge variant="outline" className="mb-2">SVG</Badge>
                  <p className="text-sm text-muted-foreground">Vector format, perfect for printing at any size</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Security Types</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium">WPA/WPA2 <Badge className="ml-2">Recommended</Badge></h3>
                  <p className="text-sm text-muted-foreground">Most secure option for modern networks</p>
                </div>
                <div>
                  <h3 className="font-medium">WEP <Badge variant="secondary" className="ml-2">Legacy</Badge></h3>
                  <p className="text-sm text-muted-foreground">Older security standard, less secure</p>
                </div>
                <div>
                  <h3 className="font-medium">Open Network</h3>
                  <p className="text-sm text-muted-foreground">No password required, public WiFi</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}