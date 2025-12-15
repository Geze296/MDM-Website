import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, TrendingUp, Users, DollarSign, BarChart } from "lucide-react"

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      client: "Allusion Barber Shop",
      industry: "Barber Shop",
      url: "https://allusionsbarbershop.com/",
      challenge:
        "Their website looked like it belonged to another decade. It featured pixelated photos, broken links, and inconsistent fonts (including Comic Sans). Navigation was confusing, key information was buried, and there was no real sense of branding or professionalism.",
      solution:
        "Our web development team at MySource Digital Marketing began with an in-depth discovery process. We studied Allusions brand identity, their competitors websites, and their customers online behavior to design a digital experience that reflected both the art and atmosphere of their barbershop.",
      results: [
        { metric: "150%", label: "Increase in Bookings" },
        { metric: "280%", label: "Organic Traffic Growth" },
        { metric: "3.2x", label: "Revenue" },
      ],
      testimonial:
        "MySource completely transformed our online presence. We went from barely visible to dominating local search results.",
      image: "allusion.png",
    },
    {
      client: "Air Jamaica",
      industry: "Virtual Airline",
      url: "https://www.airjamaicavirtual.org/",
      challenge:
        "Outdated Static Website: What was once a basic website could no longer support the interactive simulations, booking systems, and user-driven features central to the brand.",
      solution:
        "Rebuilt using Laravel and Blade templating, ensuring high performance, maintainability, and secure application logic. Enabled rapid development of feature-rich modules, real-time data handling, and scalable back-end operations for current and future simulation needs.",
      results: [
        { metric: "200%", label: "Social Media Growth" },
        { metric: "85%", label: "Increase in Direct Bookings" },
        { metric: "$120K", label: "Additional Revenue" },
      ],
      testimonial:
        "The team at MySource understood our brand and helped us tell our story in a way that resonates with adventure seekers.",
      image: "airjamica.png",
    },
    {
      client: "Lifted Meds",
      industry: "Cannabist",
      url: "https://liftedmeds.com/",
      challenge: "Content implementation was weak: product categories were unclear, copy lacked hierarchy or clarity, there were broken links or missing information.",
      solution:
        "These improvements transformed the site from a confusing, low-credibility presence into a streamlined digital asset aligned with Lifted Meds goals.",
      results: [
        { metric: "450%", label: "Email List Growth" },
        { metric: "65%", label: "Repeat Customer Increase" },
        { metric: "4.8★", label: "Average Review Rating" },
      ],
      testimonial:
        "Our customers are more engaged than ever. The email campaigns and social content have been game-changers for our business.",
      image: "liftedmeds.png",
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/success-growth-chart-abstract.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <BarChart className="size-16 mx-auto mb-6 text-secondary" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Real Results for Real Businesses
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
              See how we've helped businesses achieve remarkable growth through strategic digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className={`grid gap-12 lg:grid-cols-2 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={`animate-fade-in-up ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
                    {study.industry}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{study.client}</h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-primary">The Challenge</h3>
                      <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-primary">Our Solution</h3>
                      <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3 mb-6">
                    {study.results.map((result, resultIndex) => (
                      <Card key={resultIndex} className="text-center border-2">
                        <CardContent className="pt-6">
                          <div className="text-3xl font-bold text-secondary mb-1">{result.metric}</div>
                          <div className="text-sm text-muted-foreground">{result.label}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="p-6 bg-muted rounded-xl border-l-4 border-primary mb-6">
                    <p className="text-foreground/90 leading-relaxed italic">"{study.testimonial}"</p>
                  </div>

                  <Button asChild size="lg" className="rounded-full">
                    <Link href="/contact">
                      Get Similar Results
                      <ArrowRight className="ml-2 size-5" />
                    </Link>
                  </Button>
                </div>

                <div className={`animate-fade-in ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <a
                    href={study.url}
                    target="_blank"
                    className="block group"
                  >
                    <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gray-100 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:-translate-y-2">
                      <img
                        src={`/case-studies/${study.image}`}
                        alt={study.client}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Our Track Record</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              These numbers represent real businesses and real growth across Montana.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4 max-w-5xl mx-auto">
            {[
              { icon: Users, value: "250+", label: "Clients Served" },
              { icon: TrendingUp, value: "3.5x", label: "Average ROI" },
              { icon: DollarSign, value: "$8.5M+", label: "Revenue Generated" },
              { icon: BarChart, value: "98%", label: "Client Retention" },
            ].map((stat, index) => (
              <Card key={index} className="text-center animate-fade-in border-2">
                <CardContent className="pt-6">
                  <stat.icon className="size-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Join the growing list of Montana businesses that have transformed their digital presence with MySource.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base h-12 px-8">
              <Link href="/contact">
                Start Your Project Today
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
