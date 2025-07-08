import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Portfolio Manager",
      company: "Quantum Capital",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "VP Investments' AI algorithms have consistently outperformed our traditional strategies. The platform's predictive accuracy is remarkable.",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Hedge Fund Manager",
      company: "Alpha Dynamics",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "The real-time execution speed and advanced analytics have given us a significant edge in high-frequency trading scenarios.",
      rating: 5,
    },
    {
      name: "Dr. Emily Watson",
      role: "Quantitative Analyst",
      company: "Neural Finance",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "The quantum security features and institutional-grade infrastructure make this platform perfect for managing large-scale portfolios.",
      rating: 5,
    },
  ]

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Trusted by Industry Leaders</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            See what top financial professionals are saying about our platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-900/30 backdrop-blur-xl border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <Avatar className="w-10 h-10 mr-3">
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
