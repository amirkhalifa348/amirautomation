import { Shield, Award, Users, TrendingUp, CheckCircle, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function TrustIndicators() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Real Estate Professionals</h2>
          <p className="text-xl text-gray-600">Professional LinkedIn outreach services with proven results</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6">
            <CardContent className="pt-0">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Responsible Approach</h3>
              <p className="text-gray-600 text-sm">
                Careful, measured outreach strategies focused on authentic relationship-building
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-6">
            <CardContent className="pt-0">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Professional Service</h3>
              <p className="text-gray-600 text-sm">Dedicated account management and personalized strategy</p>
            </CardContent>
          </Card>

          <Card className="text-center p-6">
            <CardContent className="pt-0">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real Estate Focused</h3>
              <p className="text-gray-600 text-sm">Specialized expertise in real estate industry networking</p>
            </CardContent>
          </Card>

          <Card className="text-center p-6">
            <CardContent className="pt-0">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Proven Results</h3>
              <p className="text-gray-600 text-sm">Consistent network growth and professional connections</p>
            </CardContent>
          </Card>
        </div>

        {/* Professional Certifications */}
        <div className="bg-white rounded-lg p-8 shadow-sm border">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Credentials & Commitments</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">LinkedIn Marketing Certified</h4>
              <p className="text-gray-600 text-sm">
                Certified in LinkedIn marketing best practices and platform compliance
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Real Estate Industry Expert</h4>
              <p className="text-gray-600 text-sm">
                Deep understanding of real estate market dynamics and client needs
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Professional Service Guarantee</h4>
              <p className="text-gray-600 text-sm">
                Committed to delivering high-quality, results-driven LinkedIn outreach
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
