"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CheckCircle, Users, Target, Mail, Phone, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { MobileToolbar } from "@/components/mobile-toolbar"

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscriptionMessage, setSubscriptionMessage] = useState("")

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribing(true)
    setSubscriptionMessage("")

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: newsletterEmail }),
      })

      const data = await response.json()

      if (data.success) {
        setSubscriptionMessage("Successfully subscribed to newsletter!")
        setNewsletterEmail("")
      } else {
        setSubscriptionMessage("Failed to subscribe. Please try again.")
      }
    } catch (error) {
      console.error("Newsletter subscription error:", error)
      setSubscriptionMessage("Failed to subscribe. Please try again.")
    } finally {
      setIsSubscribing(false)
    }
  }

  const faqs = [
    {
      question: "How does LinkedIn outreach work for Egyptian real estate agents?",
      answer:
        "I create personalized LinkedIn campaigns targeting property investors, developers, and potential clients in Egypt and across the Middle East. The system builds authentic connections with high-value prospects interested in Egyptian real estate, respecting local business culture and investment preferences.",
    },
    {
      question: "Can you help me connect with property investors across the Middle East?",
      answer:
        "Yes! I help Egyptian real estate agents expand their network to connect with property investors not just locally, but across the entire Middle East region including UAE, Saudi Arabia, Qatar, and other MENA countries where there's significant interest in Egyptian real estate.",
    },
    {
      question: "What makes your LinkedIn outreach effective for real estate?",
      answer:
        "I specialize in crafting personalized LinkedIn messages that resonate with property investors and real estate professionals. My approach focuses on building authentic relationships and generating meaningful conversations that lead to business opportunities.",
    },
    {
      question: "What types of real estate professionals can you help me connect with?",
      answer:
        "I can help you connect with property investors, real estate developers, construction companies, property management firms, international investors looking at Egyptian real estate, and high-net-worth individuals interested in property investments.",
    },
    {
      question: "How do you ensure leads are relevant to Egyptian real estate?",
      answer:
        "I use advanced LinkedIn targeting to focus on individuals and companies with demonstrated interest in Egyptian real estate, Middle Eastern property investments, and professionals who work in real estate development across the MENA region. We'll define your ideal client profile during onboarding.",
    },
    {
      question: "Can you help with both residential and commercial real estate networking?",
      answer:
        "Yes! Whether you specialize in residential properties, commercial real estate, luxury developments, or mixed-use projects, I can tailor the outreach strategy to connect you with the right investors and clients for your specific real estate focus.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-4 relative">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%28NOBG%29%20AA%20Logo-oaF5fscGdo6EwS64YDjvAwwasbukcM.png"
              alt="Amir Automation"
              className="h-16 w-auto"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Free Consultation
            </a>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Contact Us
            </Link>
            <a
              href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Book Consultation</Button>
            </a>
          </nav>
          {/* Mobile Toolbar */}
          <MobileToolbar />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-20 px-4">
        <div className="absolute inset-0 bg-[url('/real-estate-networking.png')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%28NOBG%29%20AA%20Logo-oaF5fscGdo6EwS64YDjvAwwasbukcM.png"
              alt="Amir Automation"
              className="h-24 w-auto"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            LinkedIn Outreach for <span className="text-blue-600">Egyptian Real Estate Agents</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            I help Egyptian real estate agents build meaningful connections with property investors, developers, and
            clients across Egypt and the Middle East through strategic LinkedIn outreach.
          </p>
          <Link href="/consultation">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Book Free Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <img
                src="https://i.postimg.cc/gJx08YQL/0-2.png"
                alt="Amir - Founder"
                className="w-64 h-64 rounded-full mx-auto shadow-lg object-cover object-top"
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Amir</h2>
              <p className="text-lg text-gray-700 mb-4">
                As a LinkedIn automation specialist based in Egypt, I help Egyptian real estate agents expand their
                network across the Middle East and build meaningful connections with property investors, developers, and
                high-value clients.
              </p>
              <p className="text-lg text-gray-700">
                My approach combines proven LinkedIn strategies with personalized outreach techniques, creating
                authentic relationships that drive property sales and investment opportunities in our region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Step 1: Real Estate Market Analysis</h3>
                <p className="text-gray-600">
                  We review your portfolio and target audience, then map out who your ideal clients and investors are in
                  Egypt and the Middle East. This allows us to create a personalized LinkedIn outreach strategy tailored
                  to your goals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Step 2: Campaign Launch & Targeting</h3>
                <p className="text-gray-600">
                  I build and launch your LinkedIn outreach campaign targeting property investors, developers, and
                  potential clients across Egypt and the Middle East with personalized real estate messages.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Step 3: Network Growth & Lead Generation</h3>
                <p className="text-gray-600">
                  Monitor campaign performance and engage with interested property investors and clients while I
                  continuously optimize your outreach for the Egyptian and Middle Eastern real estate markets.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose LinkedIn Outreach for Real Estate in Egypt?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect with Property Investors</h3>
                <p className="text-gray-600">
                  Reach high-net-worth individuals and property investors not just in Egypt, but across the entire
                  Middle East and North Africa region looking for real estate opportunities.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional LinkedIn Messaging</h3>
                <p className="text-gray-600">
                  Personalized outreach messages crafted to resonate with property investors and real estate
                  professionals, ensuring authentic and professional communication that gets responses.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Developer & Investor Networks</h3>
                <p className="text-gray-600">
                  Build relationships with property developers, construction companies, and real estate investment firms
                  across Egypt and the MENA region.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Strategic Targeting & Outreach</h3>
                <p className="text-gray-600">
                  Advanced LinkedIn targeting strategies to connect you with the right property investors and clients
                  across Egypt and the Middle East, maximizing your networking success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Ready to discuss your LinkedIn strategy?</p>
            <a
              href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold">
                Schedule a Free Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Expand Your Real Estate Network Across Egypt & MENA?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join Egyptian real estate agents who are building meaningful connections with property investors and growing
            their business through strategic LinkedIn outreach.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Book Free Consultation Now
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%28WHITENOBG%29%20AA%20Logo-0ILAqI8nsEVrYphAfNQQE6Xm9DxlQ6.png"
                  alt="Amir Automation"
                  className="h-12 w-auto"
                />
                <h3 className="text-2xl font-bold">Amir Automation</h3>
              </div>
              <p className="text-gray-400 mb-4">
                LinkedIn outreach services helping Egyptian real estate agents build meaningful connections with
                property investors, developers, and clients across the Middle East and North Africa region.
              </p>
              <div className="flex gap-4">
                <a href="mailto:amir@amirautomation.com" className="text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
              <div className="space-y-2 text-gray-400">
                <p>Email: amir@amirautomation.com</p>
                <p>Business Hours: Sun-Thu 9AM-5PM Cairo Time</p>
                <p>Serving: Egypt & Middle East Region</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Stay Connected</h4>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email for updates"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600"
                >
                  {isSubscribing ? "Subscribing..." : "Subscribe to Newsletter"}
                </Button>
                {subscriptionMessage && (
                  <p
                    className={`text-sm ${subscriptionMessage.includes("Successfully") ? "text-green-400" : "text-red-400"}`}
                  >
                    {subscriptionMessage}
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 Amir Automation. All rights reserved. |{" "}
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>{" "}
              |{" "}
              <Link href="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
