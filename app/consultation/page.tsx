"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, CheckCircle, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%28WHITENOBG%29%20AA%20Logo-DNg17SRiLARkavDSSJhM71uF0Yzuiq.png"
              alt="Amir Automation"
              className="h-16 w-auto"
            />
          </Link>
          <Link href="/" className="text-blue-100 hover:text-white">
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Book Your Free Strategy Consultation</h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Let's discuss how automated LinkedIn outreach can help you connect with qualified leads and grow your real
            estate business in Egypt.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Book Your Free Call Now
          </a>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What to Expect on Our Call</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lead Targeting Setup</h3>
              <p className="text-gray-600">
                We'll identify your ideal client profile and set up targeting parameters to reach qualified real estate
                leads on LinkedIn.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Message Automation</h3>
              <p className="text-gray-600">
                Learn how automated LinkedIn outreach can consistently generate leads while you focus on closing deals
                and serving clients.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Implementation Plan</h3>
              <p className="text-gray-600">
                Get a clear roadmap for setting up your LinkedIn automation system to start generating qualified leads
                for your real estate business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calendly Booking Options */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Choose a time that works best for you. The consultation is completely free with no obligations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Calendly Booking Options */}
            <Card className="p-8">
              <CardContent className="pt-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Book Your Call</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>30-minute strategy session</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span>Available Sunday - Thursday (Cairo Time)</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <span>Completely free consultation</span>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  <a
                    href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg text-center rounded-md transition-colors"
                  >
                    Schedule via Calendly
                  </a>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-2">Or visit directly:</p>
                    <a
                      href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
                    >
                      Open Calendly in new tab
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call Preparation */}
            <Card className="p-8 bg-blue-50 border-blue-200">
              <CardContent className="pt-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Prepare</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Think About Your Goals</h4>
                      <p className="text-gray-600 text-sm">
                        How many qualified leads do you want to generate per month through LinkedIn?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Current Challenges</h4>
                      <p className="text-gray-600 text-sm">
                        What's preventing you from generating consistent leads right now?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Target Clients</h4>
                      <p className="text-gray-600 text-sm">
                        Who are your ideal clients? Property investors, first-time buyers, or commercial clients?
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Questions about the consultation? Feel free to reach out directly.</p>
            <Link href="/contact">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent">
                Contact Us First
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
