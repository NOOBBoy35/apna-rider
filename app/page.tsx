import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Bike, Car, Package, Clock, Shield, Banknote } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingWhatsApp />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Apka Rider</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">Fast, Simple, and Honest Delivery & Rides</p>
          <p className="text-lg md:text-xl text-primary font-semibold mb-8">
            No hidden charges. Just Rs. 100 inside Bahria Town, Rs. 150-300 outside (nearby societies).
          </p>
          <Link href="/order">
            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
              Place Your Order / Book a Ride
            </Button>
          </Link>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Bike className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">🛵 Fast & Reliable Deliveries</h3>
                <p className="text-muted-foreground">
                  Get your groceries, medicines, and household items delivered quickly and safely.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <Car className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">🚖 Quick Rides in Bahria Town & Nearby</h3>
                <p className="text-muted-foreground">
                  Comfortable and affordable rides within Bahria Town and surrounding areas.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">💯 Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  No surprises, no hidden fees. You know exactly what you'll pay upfront.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-card py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Simple, Honest Pricing</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary">
              <CardContent className="p-8">
                <Banknote className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-2">Rs. 100</h3>
                <p className="text-lg font-semibold mb-2">Inside Bahria Town</p>
                <p className="text-muted-foreground">All deliveries and rides within Bahria Town boundaries</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-accent">
              <CardContent className="p-8">
                <Banknote className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-accent mb-2">Rs. 150-300</h3>
                <p className="text-lg font-semibold mb-2">Nearby Societies</p>
                <p className="text-muted-foreground">Deliveries and rides to nearby societies outside Bahria Town</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Apka Rider?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quick Response</h3>
              <p className="text-muted-foreground">Fast response times and efficient service delivery</p>
            </div>
            <div className="text-center">
              <Package className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Safe Handling</h3>
              <p className="text-muted-foreground">Your items are handled with care and delivered safely</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trusted Service</h3>
              <p className="text-muted-foreground">Local, reliable service you can count on</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="relative h-12 w-12">
              <Image
                src="/images/logo-small.png"
                alt="Apka Rider Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-primary">Apka Rider</span>
          </div>
          <p className="text-muted-foreground mb-4">Fast, Simple, and Honest Delivery & Rides in Bahria Town</p>
          <p className="text-sm text-muted-foreground">© 2025 Apka Rider. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
