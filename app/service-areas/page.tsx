import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react"

export default function ServiceAreasPage() {
  const serviceAreas = [
    {
      city: "Kalispell",
      description:
        "As the economic hub of Northwest Montana, Kalispell is home to a diverse range of businesses. We help local companies stand out in this competitive market through strategic digital marketing.",
      features: [
        "Local SEO optimization",
        "Google Business Profile management",
        "Targeted local advertising",
        "Community-focused content",
      ],
    },
    {
      city: "Whitefish",
      description:
        "A premier resort destination, Whitefish businesses need marketing that captures the attention of both locals and tourists. We specialize in seasonal campaign strategies that maximize year-round revenue.",
      features: [
        "Tourism-focused marketing",
        "Seasonal campaign planning",
        "Hospitality industry expertise",
        "Multi-channel visibility",
      ],
    },
    {
      city: "Columbia Falls",
      description:
        "The Gateway to Glacier National Park, Columbia Falls businesses benefit from our understanding of tourism patterns and local community dynamics to drive sustainable growth.",
      features: [
        "Tourism and local audience targeting",
        "Reputation management",
        "Social media engagement",
        "Location-based advertising",
      ],
    },
    {
      city: "Bigfork",
      description:
        "Known for its arts scene and Flathead Lake proximity, Bigfork businesses require a unique marketing approach. We create strategies that highlight what makes your business special.",
      features: [
        "Arts and culture marketing",
        "Seasonal business optimization",
        "Community partnership promotion",
        "Visual content creation",
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/montana-map-abstract.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <MapPin className="size-16 mx-auto mb-6 text-secondary" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Proudly Serving Montana Businesses
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
              From Kalispell to Bigfork and everywhere in between, we're your local digital marketing experts.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Our Service Areas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We understand the unique characteristics and opportunities of each Montana community we serve.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
            {serviceAreas.map((area, index) => (
              <Card key={index} className="animate-fade-in border-2">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <MapPin className="size-6" />
                    </div>
                    <CardTitle className="text-2xl">{area.city}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">{area.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-3">What We Offer:</h4>
                  <ul className="space-y-2 mb-6">
                    {area.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="size-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full rounded-full bg-transparent">
                    <Link href="/contact">
                      Get Started in {area.city}
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All of Montana Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">Serving All of Montana</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              While we specialize in Northwest Montana, our services extend to businesses throughout the entire state.
              Whether you're in Missoula, Bozeman, Billings, or anywhere else in Montana, we're here to help your
              business grow.
            </p>
            <div className="grid gap-4 md:grid-cols-3 mb-8">
              {[
                "Missoula & Western Montana",
                "Bozeman & Southwest Montana",
                "Billings & Eastern Montana",
                "Great Falls & Central Montana",
                "Helena & Capital Region",
                "All Rural Communities",
              ].map((region, index) => (
                <div key={index} className="flex items-center justify-center gap-2 p-4 bg-background rounded-lg border">
                  <CheckCircle2 className="size-5 text-primary shrink-0" />
                  <span className="font-medium">{region}</span>
                </div>
              ))}
            </div>
            <Button asChild size="lg" className="rounded-full">
              <Link href="/contact">
                Contact Us Today
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Local Expertise Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Why Local Expertise Matters</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Understanding Montana's unique business landscape is crucial for digital marketing success. We know
                  the seasonal patterns, the local culture, and what resonates with Montana audiences.
                </p>
                <p>
                  Our team has worked with businesses across the state, from small family-owned shops to large
                  hospitality operations. This experience allows us to create strategies that are not just effective,
                  but specifically tailored to Montana's market.
                </p>
                <p>
                  When you partner with MySource, you're working with a team that understands your community, your
                  customers, and the challenges you face. We're not just marketers—we're your neighbors, and your
                  success is our success.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden animate-fade-in shadow-2xl">
              <img
                src="/montana-landscape-mountains-flathead-lake.jpg"
                alt="Beautiful Montana landscape"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Ready to Grow Your Montana Business?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              No matter where you're located in Montana, we're ready to help you succeed. Get in touch for a free
              consultation.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base h-12 px-8">
              <Link href="/contact">
                Schedule Your Consultation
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
