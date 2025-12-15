import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Award, Target, Users, Zap, CheckCircle2, Heart } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Results-Focused",
      description: "Every strategy, every campaign, every decision is designed to deliver measurable business results.",
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is our success. We build long-term partnerships based on trust and mutual growth.",
    },
    {
      icon: Zap,
      title: "Innovation-Driven",
      description: "We stay ahead of digital trends to keep your business at the forefront of your industry.",
    },
    {
      icon: Award,
      title: "Excellence Always",
      description: "We hold ourselves to the highest standards and never compromise on quality.",
    },
  ]

  const whyChooseUs = [
    {
      title: "Expert Team",
      description:
        "Our team comprises seasoned professionals with decades of combined experience in digital marketing, web development, design, and analytics. We bring enterprise-level expertise to businesses of all sizes.",
    },
    {
      title: "Customized Strategies",
      description:
        "No two businesses are alike, and neither are our solutions. We take the time to understand your unique challenges, goals, and market position to craft strategies that are tailored specifically for you.",
    },
    {
      title: "Data-Driven Approach",
      description:
        "Every decision we make is informed by data and analytics. We continuously monitor performance, test hypotheses, and optimize campaigns to ensure maximum return on your marketing investment.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/montana-mountain-landscape-abstract.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Your Trusted Partner in Digital Growth
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
              We're a Montana-based digital marketing agency dedicated to helping local businesses thrive in the digital
              landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                Building Success Stories Across World
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to empower Montana businesses, MySource Digital Marketing has grown from a small
                  startup to a full-service digital marketing agency trusted by over 250 businesses across the state.
                </p>
                <p>
                  We understand the unique challenges and opportunities that come with doing business in Montana. From
                  seasonal tourism patterns to the importance of local community connections, our strategies are built
                  on deep local knowledge combined with cutting-edge digital marketing expertise.
                </p>
                <p>
                  Our team is passionate about what we do, and it shows in our results. Whether you're a small business
                  in Kalispell, a resort in Whitefish, or a growing company in Missoula, we're here to help you achieve
                  your digital marketing goals.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-[600px] rounded-2xl overflow-hidden animate-fade-in">
              <img
                src="/modern-digital-marketing-office-team.jpg"
                alt="MySource team collaboration"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              These principles guide everything we do and every decision we make.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center animate-fade-in border-2">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <value.icon className="size-8" />
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{value.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Why Businesses Choose MySource
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We're more than just a service provider—we're your strategic partner in growth.
            </p>
          </div>
          <div className="grid gap-12 max-w-5xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-6 animate-fade-in">
                <div className="shrink-0">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckCircle2 className="size-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <Users className="size-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Meet Our Expert Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our diverse team brings together specialists in SEO, web development, design, content creation, and
              digital strategy to deliver comprehensive solutions.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              { name: "Micardo Cowell", role: "CEO", image: "professional+headshot+male+asian" },
              { name: "Maxwell", role: "SEO Specialist", image: "professional+headshot+male" },
              { name: "Abel", role: "Opration Manager", image: "professional+headshot+female" },
              { name: "Dua", role: "Social Media Manager", image: "professional+headshot+female+blonde" },
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden animate-fade-in border-2">
                <div className="h-64 bg-muted">
                  <img
                    src={`/.jpg?height=300&width=300&query=${member.image}`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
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
              Let's Build Something Great Together
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Ready to take your digital presence to the next level? We'd love to hear about your business and goals.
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
