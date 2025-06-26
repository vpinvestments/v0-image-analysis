import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Terms of Service</CardTitle>
          <CardDescription>Last updated: June 26, 2025</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p>
              Welcome to VP Investments. These Terms of Service govern your use of our website, services, and
              applications. By accessing or using our services, you agree to be bound by these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">2. Definitions</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Platform</strong>: The VP Investments website, mobile applications, and services.
              </li>
              <li>
                <strong>User</strong>: Any individual who accesses or uses the Platform.
              </li>
              <li>
                <strong>Content</strong>: Any information, data, text, software, graphics, messages, or other materials.
              </li>
              <li>
                <strong>Cryptocurrency</strong>: Digital or virtual currency that uses cryptography for security.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">3. Account Registration</h2>
            <p>
              To access certain features of the Platform, you must register for an account. You agree to provide
              accurate, current, and complete information during the registration process and to update such information
              to keep it accurate, current, and complete.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">4. User Responsibilities</h2>
            <p>You are responsible for:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Complying with all applicable laws and regulations</li>
              <li>Using the Platform in a manner consistent with these Terms</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">5. Risk Disclosure</h2>
            <p>
              Cryptocurrency investments involve significant risk. The value of cryptocurrencies can be volatile, and
              investments may result in the loss of your invested capital. You should not invest more than you can
              afford to lose.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">6. Intellectual Property</h2>
            <p>
              The Platform and its original content, features, and functionality are owned by VP Investments and are
              protected by international copyright, trademark, patent, trade secret, and other intellectual property
              laws.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, VP Investments shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly
              or indirectly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">8. Termination</h2>
            <p>
              We may terminate or suspend your account and access to the Platform immediately, without prior notice or
              liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">9. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision
              is material, we will provide at least 30 days' notice prior to any new terms taking effect.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">10. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at legal@vpinvestments.eu.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
