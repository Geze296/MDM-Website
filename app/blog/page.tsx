import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"

export default function BlogPage() {
  const blogPosts = [
    {
      title: "10 SEO Tips for Montana Small Businesses in 2025",
      excerpt:
        "Discover the latest SEO strategies that are working for Montana businesses this year. From local search optimization to content marketing tactics.",
      author: "Alex Thompson",
      date: "December 8, 2024",
      readTime: "8 min read",
      category: "SEO",
      image: "seo+optimization+analytics+dashboard",
    },
    {
      title: "How to Maximize Your Digital Marketing Budget",
      excerpt:
        "Learn how to get the most ROI from your marketing dollars with strategic planning, smart allocation, and data-driven decision making.",
      author: "Sarah Martinez",
      date: "December 5, 2024",
      readTime: "6 min read",
      category: "Strategy",
      image: "marketing+budget+planning+charts",
    },
    {
      title: "Social Media Trends Every Montana Business Should Know",
      excerpt:
        "Stay ahead of the curve with these emerging social media trends. Find out which platforms and strategies are gaining traction in 2025.",
      author: "Emily Johnson",
      date: "December 1, 2024",
      readTime: "7 min read",
      category: "Social Media",
      image: "social+media+marketing+mobile+phone",
    },
    {
      title: "The Ultimate Guide to Website Conversion Optimization",
      excerpt:
        "Transform your website visitors into customers with these proven conversion optimization techniques and best practices.",
      author: "David Chen",
      date: "November 28, 2024",
      readTime: "10 min read",
      category: "Web Design",
      image: "website+conversion+optimization+design",
    },
    {
      title: "Email Marketing Strategies That Actually Work",
      excerpt:
        "Cut through the inbox noise with email campaigns that engage, nurture, and convert. Real strategies from successful campaigns.",
      author: "Alex Thompson",
      date: "November 25, 2024",
      readTime: "9 min read",
      category: "Email Marketing",
      image: "email+marketing+newsletter+template",
    },
    {
      title: "Building a Strong Brand Identity for Your Montana Business",
      excerpt:
        "Learn how to create a memorable brand that resonates with your target audience and stands out in the Montana market.",
      author: "Sarah Martinez",
      date: "November 20, 2024",
      readTime: "8 min read",
      category: "Branding",
      image: "brand+identity+logo+design+creative",
    },
  ]

  const categories = ["All", "SEO", "Social Media", "Web Design", "Email Marketing", "Strategy", "Branding"]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="absolute inset-0 bg-[url('/blog-content-writing-abstract.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Digital Marketing Insights & Tips
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
              Expert advice, industry trends, and actionable strategies to help your Montana business thrive online.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <Button key={index} variant={index === 0 ? "default" : "outline"} className="rounded-full">
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
              Featured Post
            </span>
          </div>
          <Card className="overflow-hidden animate-fade-in border-2">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="relative h-64 lg:h-full">
                <img
                  src={`/.jpg?height=400&width=600&query=${blogPosts[0].image}`}
                  alt={blogPosts[0].title}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4 w-fit">
                  {blogPosts[0].category}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{blogPosts[0].title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 text-lg">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="size-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-4" />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                </div>
                <Button asChild size="lg" className="rounded-full w-fit">
                  <Link href="#">
                    Read Full Article
                    <ArrowRight className="ml-2 size-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Latest Articles</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Stay informed with our latest insights and expert advice.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(1).map((post, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in overflow-hidden border-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={`/.jpg?height=300&width=400&query=${post.image}`}
                    alt={post.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors text-balance">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="size-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Read article
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">Never Miss an Update</h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Subscribe to our newsletter and get the latest digital marketing tips, insights, and strategies delivered
              to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 h-12 px-4 rounded-full border-2 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40"
              />
              <Button size="lg" variant="secondary" className="rounded-full h-12 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
