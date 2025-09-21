import Link from "next/link"
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/amir-automation-logo-black.png" alt="Amir Automation" className="h-16 w-auto" />
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: August 2025</p>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information We Collect</h2>
            <p className="mb-4">We collect the following types of personal information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Contact Information:</strong> Name, email address, phone number
              </li>
              <li>
                <strong>LinkedIn Data:</strong> Profile information and connection data necessary to provide automation
                services
              </li>
              <li>
                <strong>Communication Data:</strong> Messages, feedback, and support requests
              </li>
              <li>
                <strong>Consultation Data:</strong> Information shared during free consultations and service discussions
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use your personal information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide LinkedIn outreach automation consultation services</li>
              <li>Schedule and conduct free consultations via Calendly</li>
              <li>Communicate with you about services and support</li>
              <li>Improve our services and customer experience</li>
              <li>Send newsletters and service updates (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Data Sharing and Third Parties</h2>
            <p className="mb-4">We may share your information with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Scheduling Services:</strong> Calendly for consultation booking and management
              </li>
              <li>
                <strong>Email Services:</strong> Brevo for newsletter delivery and communication
              </li>
              <li>
                <strong>Service Providers:</strong> Trusted partners who assist in delivering our consultation services
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law or to protect our rights
              </li>
            </ul>
            <p className="mt-4">
              We do not sell, rent, or trade your personal information to third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Storage and Security</h2>
            <p className="mb-4">We implement appropriate security measures to protect your personal information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Encrypted data transmission and storage</li>
              <li>Secure servers with restricted access</li>
              <li>Regular security audits and updates</li>
              <li>Limited access to personal data on a need-to-know basis</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Cookies and Tracking</h2>
            <p>
              We use cookies and similar technologies to improve your experience on our website, analyze usage patterns,
              and provide personalized content. You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Your Rights</h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of your personal information</li>
              <li>Object to processing of your data</li>
              <li>Data portability where applicable</li>
            </ul>
            <p className="mt-4">To exercise these rights, contact us at amir@amirautomation.com</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Children's Privacy</h2>
            <p>
              Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal
              information from children under 18.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by email
              or through our website. Your continued use of our services after such changes constitutes acceptance of
              the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us:</p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p>
                <strong>Email:</strong> amir@amirautomation.com
              </p>
              <p>
                <strong>Business Hours:</strong> Monday-Friday, 9AM-3PM EST
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <img src="/amir-automation-logo-white-minimal.png" alt="Amir Automation" className="h-12 w-auto mb-4" />
              <p className="text-gray-300 mb-4">
                Automated LinkedIn outreach for real estate agents. Build connections and grow your network with
                strategic, personalized campaigns.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/get-started" className="hover:text-white transition-colors">
                    LinkedIn Automation
                  </Link>
                </li>
                <li>
                  <a
                    href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Free Consultation
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-300">
                <p>amir@amirautomation.com</p>
                <p>Monday-Friday</p>
                <p>9 AM - 3 PM EST</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2025 Amir Automation. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
