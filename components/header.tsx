"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/service-areas", label: "Service Areas" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className={`flex size-10 items-center justify-center rounded-lg ${
                isScrolled ? "bg-primary" : "bg-white"
              }`}>
                <span className={`font-bold text-lg ${
                  isScrolled ? "text-primary-foreground" : "text-black"
                }`}>
                  MS
                </span>
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-lg leading-tight ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}>
                  MySource
                </span>
                <span className={`text-xs ${
                  isScrolled ? "text-muted-foreground" : "text-white/80"
                }`}>
                  Digital Marketing
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative"
              >
                <div className="px-3 py-2">
                  <span className={`text-sm font-medium transition-all duration-200 ${
                    isActive(link.href)
                      ? isScrolled 
                        ? "text-primary font-semibold" 
                        : "text-white font-semibold"
                      : isScrolled 
                        ? "text-foreground/80 hover:text-foreground" 
                        : "text-white/80 hover:text-white"
                  }`}>
                    {link.label}
                  </span>
                  
                  {/* Active indicator */}
                  {isActive(link.href) && (
                    <div className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full transition-all duration-300 ${
                      isScrolled ? "bg-primary" : "bg-white"
                    }`} />
                  )}
                  
                  {/* Hover effect */}
                  <div className={`absolute inset-0 rounded-md transition-all duration-200 ${
                    isActive(link.href) 
                      ? isScrolled 
                        ? "bg-primary/5" 
                        : "bg-white/5"
                      : "hover:bg-white/5"
                  }`} />
                </div>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button asChild size="lg" className={`rounded-full ${
              isScrolled ? "" : "bg-white text-black hover:bg-white/90"
            }`}>
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={`size-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            ) : (
              <Menu className={`size-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-4 py-3 transition-all duration-200 ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground/80 hover:text-foreground hover:bg-accent/50"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
                
                {/* Mobile active indicator */}
                {isActive(link.href) && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-primary" />
                )}
              </Link>
            ))}
            <Button asChild className="w-full mt-4 rounded-full">
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                Get Started
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}