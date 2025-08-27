import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Tutorials() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Tutorials
          </h1>
          
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Creating Your First WiFi QR Code</h2>
              <Badge className="mb-4">Beginner</Badge>
              
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-medium mb-2">Step 1: Enter Network Information</h3>
                  <p className="text-muted-foreground">
                    Start by entering your WiFi network name (SSID) in the first field. This is the name that appears when people search for WiFi networks.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-medium mb-2">Step 2: Add Your Password</h3>
                  <p className="text-muted-foreground">
                    Enter your network password. Use the eye icon to toggle visibility and ensure you've typed it correctly.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-medium mb-2">Step 3: Select Security Type</h3>
                  <p className="text-muted-foreground">
                    Choose WPA/WPA2 for most modern networks. Select "None" only for open public networks.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-medium mb-2">Step 4: Download Your QR Code</h3>
                  <p className="text-muted-foreground">
                    Your QR code generates automatically. Click "Download" to save it or "Copy" to paste it elsewhere.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Adding Your Company Logo</h2>
              <Badge variant="secondary" className="mb-4">Intermediate</Badge>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Make your QR codes professional by adding your company logo to the center.
                </p>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="font-medium">1. Prepare Your Logo</h3>
                    <p className="text-sm text-muted-foreground">
                      Use a square logo with transparent background (PNG format recommended). Keep it simple and high contrast.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium">2. Upload Logo</h3>
                    <p className="text-sm text-muted-foreground">
                      Click the upload area in the customization panel and select your logo file (max 5MB).
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium">3. Adjust Size</h3>
                    <p className="text-sm text-muted-foreground">
                      Use the logo size slider to find the right balance. Too large may affect QR code scanning.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium">4. Test Scanning</h3>
                    <p className="text-sm text-muted-foreground">
                      Always test your QR code with a phone to ensure it scans correctly with your logo.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Advanced Customization</h2>
              <Badge variant="outline" className="mb-4">Advanced</Badge>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Color Schemes</h3>
                  <p className="text-muted-foreground mb-2">
                    Create QR codes that match your brand colors:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Use high contrast between foreground and background</li>
                    <li>• Dark foreground on light background works best</li>
                    <li>• Avoid very light colors for the QR pattern</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Error Correction Levels</h3>
                  <p className="text-muted-foreground mb-2">
                    Higher error correction allows for larger logos but creates denser QR codes:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• <strong>Low (7%)</strong>: Smallest QR code, minimal logo space</li>
                    <li>• <strong>Medium (15%)</strong>: Good balance for most uses</li>
                    <li>• <strong>High (30%)</strong>: Best for large logos</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Export Formats</h3>
                  <p className="text-muted-foreground mb-2">
                    Choose the right format for your use case:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• <strong>PNG</strong>: Best for digital use, supports transparency</li>
                    <li>• <strong>JPG</strong>: Smaller file size for email and web</li>
                    <li>• <strong>SVG</strong>: Vector format, perfect for print materials</li>
                  </ul>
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