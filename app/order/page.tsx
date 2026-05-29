"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Package, Car } from "lucide-react"

export default function OrderPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickupAddress: "",
    dropoffAddress: "",
    serviceType: "delivery",
    details: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const phoneNumber = "923204121969"

    let message = `🚀 New ${formData.serviceType === "delivery" ? "Delivery" : "Ride"} Request\n\n`
    message += `👤 Name: ${formData.name}\n`
    message += `📱 Phone: ${formData.phone}\n`
    message += `📍 Pickup: ${formData.pickupAddress}\n`

    if (formData.serviceType === "ride" && formData.dropoffAddress) {
      message += `🎯 Drop-off: ${formData.dropoffAddress}\n`
    }

    if (formData.details) {
      message += `📝 Details: ${formData.details}\n`
    }

    message += `\nPlease confirm availability and pricing. Thank you!`

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingWhatsApp />

      <div className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Place Your Order</h1>
            <p className="text-muted-foreground">
              Fill out the form below and we'll contact you via WhatsApp immediately
            </p>
          </div>

          {/* Service Type Selection */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <Card
              className={`cursor-pointer transition-all ${
                formData.serviceType === "delivery" ? "border-primary bg-primary/5" : "hover:border-primary/50"
              }`}
              onClick={() => setFormData({ ...formData, serviceType: "delivery" })}
            >
              <CardContent className="p-6 text-center">
                <Package className="h-12 w-12 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Delivery Service</h3>
                <p className="text-sm text-muted-foreground">Groceries, medicines, household items</p>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all ${
                formData.serviceType === "ride" ? "border-primary bg-primary/5" : "hover:border-primary/50"
              }`}
              onClick={() => setFormData({ ...formData, serviceType: "ride" })}
            >
              <CardContent className="p-6 text-center">
                <Car className="h-12 w-12 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Ride Service</h3>
                <p className="text-sm text-muted-foreground">Quick rides in Bahria Town & nearby</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{formData.serviceType === "delivery" ? "Delivery Details" : "Ride Details"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="03XX-XXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="pickupAddress">
                    {formData.serviceType === "delivery" ? "Pickup Address *" : "Pickup Location *"}
                  </Label>
                  <Input
                    id="pickupAddress"
                    name="pickupAddress"
                    value={formData.pickupAddress}
                    onChange={handleInputChange}
                    required
                    placeholder={
                      formData.serviceType === "delivery"
                        ? "Where should we pick up your items?"
                        : "Where should we pick you up?"
                    }
                  />
                </div>

                {formData.serviceType === "ride" && (
                  <div>
                    <Label htmlFor="dropoffAddress">Drop-off Location *</Label>
                    <Input
                      id="dropoffAddress"
                      name="dropoffAddress"
                      value={formData.dropoffAddress}
                      onChange={handleInputChange}
                      required
                      placeholder="Where do you want to go?"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="details">
                    {formData.serviceType === "delivery" ? "What do you need delivered?" : "Additional Details"}
                  </Label>
                  <Textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder={
                      formData.serviceType === "delivery"
                        ? "e.g., Groceries from Metro, medicines from pharmacy, etc."
                        : "Any special instructions or requirements"
                    }
                    rows={4}
                  />
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pricing:</h4>
                  <p className="text-sm text-muted-foreground">
                    • Rs. 100 - Inside Bahria Town
                    <br />• Rs. 150-300 - Nearby societies outside Bahria Town
                  </p>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Send Request via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
