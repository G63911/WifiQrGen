import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: January 27, 2025
          </p>
          
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Our Privacy Commitment</h2>
              <p className="text-muted-foreground">
                At WiFi Generator, we believe privacy is a fundamental right. We've designed our service to protect your data by processing everything locally in your browser. This means your WiFi credentials and personal information never leave your device.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Data We Don't Collect</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium text-green-400">✓ WiFi Credentials</h3>
                  <p className="text-sm text-muted-foreground">Network names, passwords, and security settings are processed entirely in your browser.</p>
                </div>
                <div>
                  <h3 className="font-medium text-green-400">✓ Uploaded Logos</h3>
                  <p className="text-sm text-muted-foreground">Logo files are processed locally and never uploaded to our servers.</p>
                </div>
                <div>
                  <h3 className="font-medium text-green-400">✓ Generated QR Codes</h3>
                  <p className="text-sm text-muted-foreground">QR codes are created in your browser and remain on your device.</p>
                </div>
                <div>
                  <h3 className="font-medium text-green-400">✓ Personal Information</h3>
                  <p className="text-sm text-muted-foreground">We don't require accounts or collect personal details to use our service.</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Information We May Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Anonymous Usage Analytics</h3>
                  <p className="text-muted-foreground">
                    We may collect anonymous usage statistics to improve our service, such as:
                  </p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                    <li>Number of QR codes generated (without content)</li>
                    <li>Popular customization options</li>
                    <li>Browser and device type for compatibility</li>
                    <li>General geographic region (country level)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium">Contact Information</h3>
                  <p className="text-muted-foreground">
                    If you contact us for support, we'll collect the information you provide (name, email, message) solely to respond to your inquiry.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">How We Protect Your Data</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium">Client-Side Processing</h3>
                  <p className="text-sm text-muted-foreground">All QR code generation happens in your browser using JavaScript. No data is transmitted to our servers.</p>
                </div>
                <div>
                  <h3 className="font-medium">Secure Connections</h3>
                  <p className="text-sm text-muted-foreground">Our website uses HTTPS encryption to protect any communication with our servers.</p>
                </div>
                <div>
                  <h3 className="font-medium">No Third-Party Tracking</h3>
                  <p className="text-sm text-muted-foreground">We don't use invasive tracking scripts or share data with third-party advertisers.</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Cookies and Local Storage</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium">Essential Cookies</h3>
                  <p className="text-sm text-muted-foreground">We use minimal cookies for basic website functionality and remembering your preferences.</p>
                </div>
                <div>
                  <h3 className="font-medium">Local Storage</h3>
                  <p className="text-sm text-muted-foreground">Your browser may store customization preferences locally for a better experience. This data never leaves your device.</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
              <div className="space-y-3">
                <p className="text-muted-foreground">Since we don't collect personal data, there's minimal data to manage. However, you can:</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Clear your browser's local storage to remove any saved preferences</li>
                  <li>Contact us to delete any support correspondence</li>
                  <li>Opt out of analytics by using browser privacy features</li>
                  <li>Request information about any data we may have collected</li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> privacy@wifigenerator.com</p>
                <p><strong>Support:</strong> support@wifigenerator.com</p>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy occasionally to reflect changes in our practices or applicable laws. We'll notify users of significant changes by updating the "Last updated" date above.
              </p>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}