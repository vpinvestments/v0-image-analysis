import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
          <CardDescription>Last updated: June 26, 2025</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p>
              VP Investments ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you use our website, mobile
              application, and services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
            <div className="space-y-3">
              <div>
                <h3 className="font-medium">Personal Information</h3>
                <p>
                  We may collect personal information that you voluntarily provide to us, including but not limited to:
                </p>
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Name, email address, and contact details</li>
                  <li>Date of birth and nationality</li>
                  <li>Government-issued identification for KYC purposes</li>
                  <li>Financial information and transaction history</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium">Usage Information</h3>
                <p>
                  We automatically collect certain information about your device and how you interact with our services,
                  including:
                </p>
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>IP address and device identifiers</li>
                  <li>Browser type and operating system</li>
                  <li>Pages viewed and features used</li>
                  <li>Time spent on the platform and login patterns</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
            <p>We may use the information we collect for various purposes, including to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and manage your account</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Detect and prevent fraud, security breaches, and other harmful activities</li>
              <li>Communicate with you about products, services, and events</li>
              <li>Analyze usage patterns and optimize user experience</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">4. Information Sharing</h2>
            <p>We may share your information with:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Service providers who perform services on our behalf</li>
              <li>Financial institutions and payment processors to facilitate transactions</li>
              <li>Legal and regulatory authorities when required by law</li>
              <li>Business partners with your consent</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission
              over the Internet or electronic storage is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate or incomplete information</li>
              <li>Deletion of your personal information</li>
              <li>Restriction or objection to processing</li>
              <li>Data portability</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">7. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to collect information about your browsing activities.
              You can manage your cookie preferences through your browser settings. For more information, please see our
              Cookie Policy.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">8. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at privacy@vpinvestments.eu.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
