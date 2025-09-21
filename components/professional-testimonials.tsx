import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function ProfessionalTestimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      title: "Senior Real Estate Agent",
      company: "Premier Properties Group",
      content:
        "The LinkedIn outreach strategy has been a game-changer for my business. I'm now connecting with high-quality prospects who are genuinely interested in real estate services. The personalized approach makes all the difference.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      title: "Real Estate Team Leader",
      company: "Metropolitan Realty",
      content:
        "What impressed me most was the professional approach and attention to LinkedIn compliance. The campaigns are well-crafted and have helped me build meaningful professional relationships in my market area.",
      rating: 5,
    },
    {
      name: "Jennifer Martinez",
      title: "Luxury Home Specialist",
      company: "Elite Real Estate Solutions",
      content:
        "The monthly strategy calls and ongoing optimization have been invaluable. It's clear that Amir understands both LinkedIn marketing and the real estate industry. Highly recommend for serious professionals.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Real Estate Professionals Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from agents who have transformed their networking approach with professional LinkedIn outreach
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="p-8">
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <Quote className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="flex items-center mb-4 mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>

                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.title}</p>
                  <p className="text-sm text-blue-600">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to join these successful real estate professionals?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Schedule Free Consultation
            </a>
            <a
              href="/get-started"
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
