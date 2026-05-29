import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Package, Car, Clock, CheckCircle } from "lucide-react"

export default function OrdersPage() {
  // This is a placeholder page for future order tracking functionality
  const sampleOrders = [
    {
      id: "ORD-001",
      type: "delivery",
      customer: "Ahmed Khan",
      pickup: "Metro Store, Phase 4",
      dropoff: "House 123, Phase 7",
      status: "completed",
      amount: 100,
      date: "2024-01-15",
    },
    {
      id: "ORD-002",
      type: "ride",
      customer: "Sara Ali",
      pickup: "Phase 2 Gate",
      dropoff: "Gulberg Greens",
      status: "in-progress",
      amount: 200,
      date: "2024-01-15",
    },
    {
      id: "ORD-003",
      type: "delivery",
      customer: "Hassan Sheikh",
      pickup: "Pharmacy Plus",
      dropoff: "Phase 8 Extension",
      status: "pending",
      amount: 100,
      date: "2024-01-15",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-blue-600 bg-blue-100"
      case "in-progress":
        return "text-blue-600 bg-blue-100"
      case "pending":
        return "text-yellow-600 bg-yellow-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "in-progress":
        return <Clock className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingWhatsApp />

      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">Order Management</h1>
            <p className="text-lg text-muted-foreground">Track and manage your service requests (Apka Rider's Reference)</p>
          </div>

          <div className="mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold mb-2">Coming Soon!</h2>
                  <p className="text-muted-foreground">
                    This page will be used for order tracking and management in the future. For now, all orders are
                    managed through WhatsApp conversations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sample Orders for Demo */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6">Recent Orders (Sample)</h2>

            {sampleOrders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        {order.type === "delivery" ? (
                          <Package className="h-6 w-6 text-primary" />
                        ) : (
                          <Car className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{order.id}</h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}
                          >
                            {getStatusIcon(order.status)}
                            <span className="capitalize">{order.status.replace("-", " ")}</span>
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          <strong>{order.customer}</strong> • {order.date}
                        </p>
                        <p className="text-sm">
                          <strong>From:</strong> {order.pickup}
                        </p>
                        <p className="text-sm">
                          <strong>To:</strong> {order.dropoff}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">Rs. {order.amount}</p>
                      <p className="text-sm text-muted-foreground capitalize">{order.type}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle>Future Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Real-time order tracking</li>
                  <li>• Customer feedback and ratings</li>
                  <li>• Automated order status updates</li>
                  <li>• Revenue and analytics dashboard</li>
                  <li>• Customer history and preferences</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
