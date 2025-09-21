import Link from "next/link"

export default function TermsOfService() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: January 2025</p>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Service Description</h2>
            <p>
              Amir Automation provides LinkedIn outreach automation consultation services designed to help Egyptian real
              estate agents build connections and expand their professional network. Our service includes free
              consultations, strategy development, campaign guidance, and ongoing support through scheduled calls.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Risk Disclosure</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <p className="font-semibold text-yellow-800">IMPORTANT WARNING:</p>
              <p className="text-yellow-700">
                LinkedIn's terms of service prohibit automation tools. By using our service, you acknowledge that
                LinkedIn may restrict, suspend, or permanently ban your account. This risk exists with any automation
                service, regardless of the approach used.
              </p>
            </div>
            <p>
              While we employ careful, measured strategies designed to minimize risk, we cannot guarantee that your
              LinkedIn account will not face restrictions or bans.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Consultation Services</h2>
            <p className="mb-4">Our consultation services include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Free initial consultation via Calendly booking</li>
              <li>LinkedIn automation strategy development</li>
              <li>Target audience identification and research</li>
              <li>Campaign setup guidance and best practices</li>
              <li>Ongoing support and optimization recommendations</li>
            </ul>
            <p className="mt-4">
              All consultations are scheduled through our Calendly booking system and conducted remotely.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Client Responsibilities</h2>
            <p className="mb-4">As a client, you agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate information for campaign setup</li>
              <li>Maintain your LinkedIn account in good standing</li>
              <li>Respond professionally to interested prospects</li>
              <li>Follow LinkedIn's community guidelines where possible</li>
              <li>Accept full responsibility for your LinkedIn account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Amir Automation Responsibilities</h2>
            <p className="mb-4">We commit to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide professional consultation and strategic guidance</li>
              <li>Develop personalized outreach strategies</li>
              <li>Offer ongoing support and optimization advice</li>
              <li>Maintain confidentiality of client information</li>
              <li>Provide timely responses to consultation requests</li>
            </ul>
            <p className="mt-4 font-semibold">
              We are NOT responsible for LinkedIn account restrictions, bans, or any consequences resulting from
              automation use based on our guidance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Alternative Solutions and Support</h2>
            <p>
              If issues arise with your LinkedIn account, we will provide guidance on alternative strategies and
              solutions during follow-up consultations. Our support is advisory in nature and does not guarantee
              specific outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Service Availability</h2>
            <p className="mb-4">Consultation services are provided:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Scheduling:</strong> Through Calendly booking system
              </li>
              <li>
                <strong>Availability:</strong> Monday-Friday, 9AM-3PM EST
              </li>
              <li>
                <strong>Format:</strong> Remote consultations via video call or phone
              </li>
              <li>
                <strong>Cancellation:</strong> 24-hour notice required for rescheduling
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Termination of Service</h2>
            <p className="mb-4">Either party may discontinue consultation services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Client Termination:</strong> No notice required for consultation services
              </li>
              <li>
                <strong>Our Termination:</strong> We reserve the right to refuse service for terms violation
              </li>
              <li>
                <strong>No Fees:</strong> Consultation services are provided free of charge
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Limitation of Liability</h2>
            <p className="mb-4">Amir Automation's liability is limited as follows:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>No liability for LinkedIn account restrictions or bans</li>
              <li>No liability for lost leads, connections, or business opportunities</li>
              <li>Maximum liability limited to the amount paid for services in the current month</li>
              <li>No liability for indirect, consequential, or punitive damages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Indemnification</h2>
            <p>
              You agree to hold Amir Automation harmless and indemnify us against any claims, damages, losses, or
              expenses arising from your use of our automation services, including but not limited to LinkedIn account
              restrictions or violations of platform terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Modification of Terms</h2>
            <p>
              We reserve the right to update these Terms of Service at any time. Material changes will be communicated
              via email or website notification. Continued use of our services after changes constitutes acceptance of
              the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Governing Law</h2>
            <p>
              These Terms of Service are governed by the laws of Egypt. Any disputes will be resolved in the appropriate
              courts of Egypt.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Acceptance</h2>
            <p>
              By purchasing or using our services, you acknowledge that you have read, understood, and agree to be bound
              by these Terms of Service. You confirm that you understand the risks associated with LinkedIn automation
              and accept full responsibility for any consequences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Contact Information</h2>
            <p>For questions about these Terms of Service, contact us:</p>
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
