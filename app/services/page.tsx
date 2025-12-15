import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Search, Code, Share2, Mail, Palette, BarChart3, CheckCircle2 } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      id: "web-design",
      icon: Code,
      image: "web-development.png",
      title: "Web Development",
      description: "Beautiful, high-performing websites that captivate visitors and convert them into customers.",
      features: [
        "Custom website design",
        "Responsive mobile-first development",
        "E-commerce solutions",
        "Website maintenance and support",
        "Performance optimization",
        "CMS integration (WordPress, Shopify, etc.)",
      ],
      benefits:
        "Your website is your digital storefront. We create stunning, fast-loading websites that provide exceptional user experiences and drive conversions.",
    },
    {
      id: "seo",
      icon: Search,
      image: "seo.png",
      title: "Search Engine Optimization (SEO)",
      description: "Dominate search rankings and attract more qualified leads with our comprehensive SEO services.",
      features: [
        "Local SEO for Montana businesses",
        "Keyword research and strategy",
        "On-page optimization",
        "Technical SEO audits",
        "Link building and outreach",
        "Monthly performance reporting",
      ],
      benefits:
        "Increase organic traffic by an average of 250% within 6 months. Our SEO strategies are proven to boost visibility and drive qualified leads to your business.",
    },
    {
      id: "social-media",
      icon: Share2,
      image: "smm.png",
      title: "Social Media Management",
      description: "Build your brand, engage your audience, and drive business results across all social platforms.",
      features: [
        "Social media strategy development",
        "Content creation and scheduling",
        "Community management",
        "Social advertising campaigns",
        "Influencer partnerships",
        "Analytics and reporting",
      ],
      benefits:
        "Grow your social following by 300%+ and increase engagement rates. We help you build a loyal community around your brand.",
    },
    {
      id: "email-marketing",
      icon: Mail,
      image: "email.png",
      title: "Email Marketing",
      description: "Personalized email campaigns that nurture leads, build relationships, and generate revenue.",
      features: [
        "Email strategy and planning",
        "List building and segmentation",
        "Campaign design and copywriting",
        "Marketing automation",
        "A/B testing and optimization",
        "Performance analytics",
      ],
      benefits:
        "Achieve email ROI of up to 42:1. Our targeted campaigns turn subscribers into customers and customers into brand advocates.",
    },
    {
      id: "graphic-design",
      icon: Palette,
      image: "graphics.png",
      title: "Graphic Design",
      description:
        "Stunning visual content that captures attention, communicates your message, and strengthens your brand.",
      features: [
        "Logo and brand identity design",
        "Marketing collateral creation",
        "Social media graphics",
        "Infographics and data visualization",
        "Print design",
        "Brand style guides",
      ],
      benefits:
        "Stand out with professional designs that reflect your brand's unique personality and resonate with your target audience.",
    },
    {
      id: "content-creation",
      icon: BarChart3,
      title: "Content Creation",
      image: "content.png",
      description: "Compelling content that resonates with your audience, establishes authority, and drives action.",
      features: [
        "Content strategy development",
        "Blog writing and articles",
        "Video production and editing",
        "Photography and image editing",
        "Case studies and white papers",
        "Content calendar management",
      ],
      benefits:
        "Quality content attracts 3x more leads than traditional marketing. We create content that educates, engages, and converts.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/digital-services-abstract-pattern.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Comprehensive Digital Marketing Services
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
              From strategy to execution, we deliver integrated solutions that drive measurable business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid gap-12 lg:grid-cols-2 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={`animate-fade-in-up ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex size-16 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <service.icon className="size-8" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-balance">{service.title}</h2>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <div className="mb-6">
                    <h3 className="font-semibold text-xl mb-4">What's Included:</h3>
                    <ul className="grid gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="size-5 text-secondary shrink-0 mt-0.5" />
                          <span className="text-foreground/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 bg-secondary/10 rounded-xl mb-6 border-l-4 border-secondary">
                    <p className="text-foreground/90 leading-relaxed">
                      <strong className="text-secondary">Impact: </strong>
                      {service.benefits}
                    </p>
                  </div>
                  <Button asChild size="lg" className="rounded-full">
                    <Link href="/contact">
                      Get Started with {service.title.split(" ")[0]}
                      <ArrowRight className="ml-2 size-5" />
                    </Link>
                  </Button>
                </div>
                <div className={`animate-fade-in ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  {/* <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      // src={`/.jpg?height=500&width=700&query=${service.title.toLowerCase().replace(/\s+/g, "+")}`}
                      src={`/services/${service.image}`}
                      alt={service.title}
                      className="object-cover w-full h-full"
                    />
                  </div> */}
                  <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                    <img
                      src={`/services/${service.image}`}
                      alt={service.title}
                      className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/20" />
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Ready to Transform Your Digital Marketing?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Let's create a customized strategy tailored to your business goals. Get started with a free consultation.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base h-12 px-8">
              <Link href="/contact">
                Request a Consultation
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
