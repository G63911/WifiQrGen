import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: January 27, 2025
          </p>
          
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By using WiFi Generator ("the Service"), you agree to these Terms of Service. If you don't agree with these terms, please don't use our service.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Description of Service</h2>
              <p className="text-muted-foreground mb-4">
                WiFi Generator is a free, browser-based tool that allows users to create QR codes for WiFi network sharing. The service includes:
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>WiFi QR code generation with customization options</li>
                <li>Logo embedding capabilities</li>
                <li>Multiple export formats (PNG, JPG, SVG)</li>
                <li>Privacy-focused, client-side processing</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Acceptable Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-green-400 mb-2">✓ Permitted Uses</h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Creating QR codes for legitimate WiFi networks you own or manage</li>
                    <li>Using the service for personal, educational, or commercial purposes</li>
                    <li>Embedding your own logos and branding in generated QR codes</li>
                    <li>Sharing and distributing QR codes you create</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium text-red-400 mb-2">✗ Prohibited Uses</h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Creating QR codes for networks you don't own or have permission to share</li>
                    <li>Using copyrighted logos or images without proper authorization</li>
                    <li>Attempting to hack, exploit, or disrupt our service</li>
                    <li>Using the service for illegal activities or malicious purposes</li>
                    <li>Creating misleading or fraudulent QR codes</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Intellectual Property</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium">Your Content</h3>
                  <p className="text-sm text-muted-foreground">
                    You retain ownership of any logos, images, or content you upload. You're responsible for ensuring you have the right to use such content.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">Generated QR Codes</h3>
                  <p className="text-sm text-muted-foreground">
                    QR codes you generate belong to you. We claim no ownership over your generated content.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">Our Service</h3>
                  <p className="text-sm text-muted-foreground">
                    The WiFi Generator application, design, and underlying technology remain our intellectual property.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Privacy and Data</h2>
              <p className="text-muted-foreground mb-4">
                Our service is designed with privacy in mind:
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>All QR code generation happens locally in your browser</li>
                <li>We don't collect or store your WiFi credentials</li>
                <li>Uploaded logos are processed locally and not transmitted to our servers</li>
                <li>See our Privacy Policy for complete details</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Service Availability</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium">Best Effort Basis</h3>
                  <p className="text-sm text-muted-foreground">
                    We provide the service on a "best effort" basis. While we strive for 99.9% uptime, we don't guarantee continuous availability.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">Maintenance</h3>
                  <p className="text-sm text-muted-foreground">
                    We may perform maintenance that temporarily affects service availability. We'll minimize disruptions when possible.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">No Warranty</h3>
                  <p className="text-sm text-muted-foreground">
                    The service is provided "as is" without warranties of any kind, express or implied.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground mb-4">
                To the maximum extent permitted by law:
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>We're not liable for any indirect, incidental, or consequential damages</li>
                <li>Our total liability is limited to the amount you paid for the service (which is $0 for our free service)</li>
                <li>You use QR codes at your own risk and should test them before distribution</li>
                <li>We're not responsible for any security issues related to the WiFi networks you create QR codes for</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>
              <div className="space-y-3">
                <p className="text-muted-foreground">By using our service, you agree to:</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Use the service lawfully and responsibly</li>
                  <li>Ensure you have permission to share WiFi network credentials</li>
                  <li>Test QR codes before distributing them</li>
                  <li>Respect intellectual property rights when uploading logos</li>
                  <li>Keep your browser updated for security and compatibility</li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Termination</h2>
              <p className="text-muted-foreground">
                You may stop using our service at any time. We reserve the right to restrict access to users who violate these terms, though given our privacy-focused design, we have limited ability to monitor individual usage.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may update these Terms of Service to reflect changes in our service or applicable laws. Significant changes will be indicated by updating the "Last updated" date. Continued use of the service constitutes acceptance of updated terms.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> legal@wifigenerator.com</p>
                <p><strong>Support:</strong> support@wifigenerator.com</p>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms of Service are governed by applicable laws. Any disputes will be resolved through appropriate legal channels in the jurisdiction where our service is operated.
              </p>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}