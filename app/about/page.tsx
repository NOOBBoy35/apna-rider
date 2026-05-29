import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Heart, MapPin, Clock, Shield } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingWhatsApp />

      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">About Apka Rider</h1>
            <p className="text-lg text-muted-foreground">Your trusted local delivery and ride service in Bahria Town</p>
          </div>

          {/* Hero Image Placeholder */}
          <div className="mb-12">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="relative mx-auto w-80 h-80 mb-4">
                  <Image
                    src="/images/logo.png"
                    alt="Apka Rider - Your friendly delivery service"
                    fill
                    className="object-contain rounded-lg"
                    priority
                  />
                </div>
                <p className="text-sm text-muted-foreground">Your friendly Apka Rider, ready to serve!</p>
              </CardContent>
            </Card>
          </div>

          {/* About Story */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Heart className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold">My Story</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  I'm your <strong>Apka Rider</strong>, based right here in Bahria Town. I believe in fair and honest
                  service without hidden costs or complicated processes. Whether it's groceries from your favorite
                  store, medicines from the pharmacy, household items, or a quick ride across town, I've got you
                  covered.
                </p>
                <p className="mb-4">
                  What started as a simple idea to help my neighbors has grown into a trusted service that hundreds of
                  families rely on. I understand the value of time and money, which is why I keep things simple - no
                  apps to download, no accounts to create, just honest service at transparent prices.
                </p>
                <p>
                  <strong>Support local and let's make life simple together!</strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardContent className="p-6">
                <MapPin className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Local & Reliable</h3>
                <p className="text-muted-foreground">
                  Based in Bahria Town, I know every street and the best routes to get your items delivered quickly and
                  safely.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Shield className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Honest Pricing</h3>
                <p className="text-muted-foreground">
                  No hidden charges, no surge pricing. Just Rs. 100 inside Bahria Town and Rs. 150-300 for nearby areas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Clock className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Quick Response</h3>
                <p className="text-muted-foreground">
                  I respond to WhatsApp messages quickly and keep you updated throughout the delivery or ride.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Heart className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Personal Touch</h3>
                <p className="text-muted-foreground">
                  Every customer is treated like family. Your satisfaction and trust are my top priorities.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Service Areas */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Service Areas</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="bg-primary/10 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">Rs. 100</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Inside Bahria Town</h3>
                  <p className="text-muted-foreground text-sm">
                    All phases and sectors within Bahria Town Lahore
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-accent/10 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-lg font-bold text-accent">Rs. 150-300</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Nearby Societies</h3>
                  <p className="text-muted-foreground text-sm">Canal Gardens, Sukh Chayn, Jubilee Town, Superior Housing Society</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
