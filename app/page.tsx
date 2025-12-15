import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Code,
  Mail,
  Palette,
  Search,
  Share2,
  CheckCircle2,
  Star,
  TrendingUp,
} from "lucide-react"

export default function HomePage() {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization",
      description: "Dominate search rankings with our data-driven SEO strategies tailored for Montana businesses.",
      href: "/services#seo",
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Beautiful, high-performing websites that convert visitors into customers.",
      href: "/services#web-design",
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description: "Build your brand and engage your audience across all social platforms.",
      href: "/services#social-media",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Personalized email campaigns that nurture leads and drive sales.",
      href: "/services#email-marketing",
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Stunning visual content that captures attention and communicates your brand.",
      href: "/services#graphic-design",
    },
    {
      icon: BarChart3,
      title: "Content Creation",
      description: "Compelling content that resonates with your audience and boosts engagement.",
      href: "/services#content-creation",
    },
  ]

  const stats = [
    { value: "250+", label: "Clients Served" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "3.5x", label: "Average ROI" },
    { value: "15+", label: "Years Experience" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Allusion Barber Shop",
      content: "MySource transformed our online presence. Our bookings increased by 150% in just six months!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      company: "Airjamaica Virtual",
      content: "Professional, responsive, and results-driven. Best marketing partner we've ever had.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      company: "Lifted Meds",
      content: "Their SEO expertise put us on the map. We now rank #1 for all our target keywords.",
      rating: 5,
    },
  ]

  const whyChooseUs = [
    {
      title: "Expert Team",
      description: "Seasoned professionals with deep expertise in digital marketing, design, and development.",
    },
    {
      title: "Customized Strategies",
      description: "Tailored solutions designed specifically for your business goals and target audience.",
    },
    {
      title: "Data-Driven Approach",
      description: "Every decision backed by analytics and insights to maximize your return on investment.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      {/* <section className="relative min-h-[85vh] pt-32 pb-24 lg:min-h-[90vh] lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90"> */}

      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/abstract-digital-network.png')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 text-balance">
              Elevate Your Digital Presence Across World
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed text-pretty max-w-2xl mx-auto">
              Partner with Montana's premier digital marketing agency. We transform businesses through strategic SEO,
              stunning web design, and data-driven campaigns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="rounded-full text-base h-12 px-8">
                <Link href="/contact">
                  Get Your Free Consultation
                  <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full text-base h-12 px-8 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Comprehensive Digital Marketing Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              From strategy to execution, we deliver results that drive growth and exceed expectations.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in border-2"
              >
                <CardHeader>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Learn more
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Why Businesses Choose MySource
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We combine local expertise with world-class digital marketing strategies to deliver exceptional results.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="flex justify-center mb-4">
                  <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <CheckCircle2 className="size-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Don't just take our word for it. Hear from the businesses we've helped grow.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="animate-fade-in border-2">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="size-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <CardDescription className="text-base leading-relaxed text-foreground">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.company}</div>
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
            <TrendingUp className="size-16 mx-auto mb-6 text-secondary" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Ready to Transform Your Digital Marketing?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Let's discuss how we can help your business grow. Schedule your free consultation today.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base h-12 px-8">
              <Link href="/contact">
                Get Started Now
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
