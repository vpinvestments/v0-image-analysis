import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function CookiesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Cookie Policy</CardTitle>
          <CardDescription>Last updated: June 26, 2025</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">What are cookies?</h2>
            <p>
              Cookies are small text files that are placed on your computer or mobile device when you browse websites.
              They are widely used to make websites work more efficiently and provide information to the website owners.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">How we use cookies</h2>
            <p>VP Investments uses cookies for the following purposes:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>To enable certain functions of the website</li>
              <li>To provide analytics</li>
              <li>To store your preferences</li>
              <li>To enable ad delivery and behavioral targeting</li>
              <li>To authenticate users and prevent fraudulent use of user accounts</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Types of cookies we use</h2>
            <div className="space-y-3">
              <div>
                <h3 className="font-medium">Essential cookies</h3>
                <p>
                  These cookies are necessary for the website to function and cannot be switched off in our systems.
                </p>
              </div>
              <div>
                <h3 className="font-medium">Performance cookies</h3>
                <p>
                  These cookies allow us to count visits and traffic sources so we can measure and improve the
                  performance of our site.
                </p>
              </div>
              <div>
                <h3 className="font-medium">Functional cookies</h3>
                <p>These cookies enable the website to provide enhanced functionality and personalization.</p>
              </div>
              <div>
                <h3 className="font-medium">Targeting cookies</h3>
                <p>
                  These cookies may be set through our site by our advertising partners to build a profile of your
                  interests.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">How to control cookies</h2>
            <p>
              You can control and/or delete cookies as you wish. You can delete all cookies that are already on your
              computer and you can set most browsers to prevent them from being placed. If you do this, however, you may
              have to manually adjust some preferences every time you visit a site and some services and functionalities
              may not work.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Contact us</h2>
            <p>If you have any questions about our use of cookies, please contact us at privacy@vpinvestments.eu.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
