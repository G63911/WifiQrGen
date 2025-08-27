import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ApiReference() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            API Reference
          </h1>
          
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">WiFi Configuration Endpoints</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-green-600">POST</Badge>
                    <code className="text-sm">/api/wifi-configs</code>
                  </div>
                  <p className="text-muted-foreground mb-3">Create a new WiFi configuration</p>
                  <div className="bg-muted p-4 rounded-lg">
                    <pre className="text-sm overflow-x-auto">
{`{
  "ssid": "MyNetwork",
  "password": "mypassword",
  "security": "WPA",
  "hidden": false
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">GET</Badge>
                    <code className="text-sm">/api/wifi-configs/:id</code>
                  </div>
                  <p className="text-muted-foreground">Retrieve a WiFi configuration by ID</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">QR Customization Endpoints</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-green-600">POST</Badge>
                    <code className="text-sm">/api/qr-customizations</code>
                  </div>
                  <p className="text-muted-foreground mb-3">Create QR code customization settings</p>
                  <div className="bg-muted p-4 rounded-lg">
                    <pre className="text-sm overflow-x-auto">
{`{
  "foregroundColor": "#000000",
  "backgroundColor": "#ffffff",
  "size": 512,
  "logoSize": 15,
  "errorCorrection": "M",
  "margin": 4,
  "format": "png"
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-green-600">POST</Badge>
                    <code className="text-sm">/api/upload-logo</code>
                  </div>
                  <p className="text-muted-foreground">Upload a logo image for QR code embedding</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Accepts multipart/form-data with 'logo' field. Max size: 5MB
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Response Formats</h2>
              <p className="text-muted-foreground mb-4">
                All API responses are in JSON format with appropriate HTTP status codes.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Success Response (200)</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <pre className="text-sm">
{`{
  "id": "uuid-string",
  "ssid": "MyNetwork",
  "password": "mypassword",
  "security": "WPA",
  "hidden": false,
  "createdAt": "2025-01-27T12:00:00Z"
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Error Response (4xx/5xx)</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <pre className="text-sm">
{`{
  "error": "Description of the error"
}`}
                    </pre>
                  </div>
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