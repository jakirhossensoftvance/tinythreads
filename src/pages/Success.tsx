import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ShoppingBag, ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface OrderDetails {
  session: {
    id: string;
    amount_total: number;
    currency: string;
    payment_status: string;
    line_items: Array<{
      description: string;
      quantity: number;
      amount_total: number;
    }>;
    customer_email?: string;
    created: number;
  };
}

const Success = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided");
      setLoading(false);
      return;
    }

    const fetchOrderDetails = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-checkout-session?session_id=${sessionId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "apikey": import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch order details");
        }

        setOrderDetails(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5 flex items-center justify-center px-4">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg font-heading font-bold text-foreground">Loading your order...</p>
          <p className="text-sm text-muted-foreground mt-2">Please wait a moment</p>
        </div>
      </div>
    );
  }

  if (error || !orderDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md border-4 border-dashed border-destructive/50 shadow-xl">
          <CardHeader className="text-center pb-6">
            <div className="text-destructive text-6xl mb-4">⚠️</div>
            <CardTitle className="text-3xl font-heading font-black">Oops!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-lg text-muted-foreground">
              {error || "Unable to load order details. Please try again."}
            </p>
            <Button variant="hero" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Shop
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { session } = orderDetails;
  const total = (session.amount_total / 100).toFixed(2);
  const date = new Date(session.created * 1000).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <Card className="border-4 border-dashed border-primary shadow-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 text-center py-10 sm:py-12">
            <CheckCircle className="h-16 w-16 sm:h-20 sm:w-20 text-green-500 mx-auto mb-4 sm:mb-6" />
            <CardTitle className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight text-shadow-triple">
              ORDER CONFIRMED! 🎉
            </CardTitle>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Thank you for your purchase! Your order has been successfully processed.
            </p>
          </CardHeader>

          <CardContent className="p-6 sm:p-8 space-y-8">
            {/* Order Summary */}
            <div className="bg-card/60 rounded-2xl p-6 border-2 border-secondary shadow-inner">
              <h3 className="text-xl sm:text-2xl font-heading font-bold mb-6 flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 sm:h-7 sm:w-7 text-tertiary" />
                Order Summary
              </h3>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <span className="font-medium">Order ID:</span>
                  <span className="font-mono text-xs sm:text-sm break-all">{session.id}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <span className="font-medium">Date:</span>
                  <span>{date}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <span className="font-medium">Email:</span>
                  <span className="break-words">{session.customer_email || "N/A"}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <span className="font-medium">Status:</span>
                  <span className="capitalize text-green-600 font-bold text-lg">
                    {session.payment_status}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pt-4 border-t-2 border-muted">
                  <span className="text-lg sm:text-xl font-heading font-bold">Total:</span>
                  <span className="text-2xl sm:text-3xl font-heading font-black text-tertiary">
                    ${total} {session.currency.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Purchased Items */}
            {session.line_items?.length > 0 && (
              <div className="bg-card/60 rounded-2xl p-6 border-2 border-secondary shadow-inner">
                <h3 className="text-xl sm:text-2xl font-heading font-bold mb-6">Items Purchased</h3>
                <div className="space-y-5">
                  {session.line_items.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-background/50 rounded-xl border border-muted"
                    >
                      <div className="flex-1">
                        <h4 className="font-heading font-bold text-base sm:text-lg">
                          {item.description}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-heading font-bold text-tertiary text-lg sm:text-xl">
                          ${(item.amount_total / 100).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions & Footer */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button variant="hero" size="lg" asChild className="w-full sm:flex-1">
                <Link to="/">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Continue Shopping
                </Link>
              </Button>
            </div>

            <div className="text-center text-sm sm:text-base text-muted-foreground mt-8">
              <p>A confirmation email has been sent to your email address (if provided).</p>
              <p className="mt-2">
                Need help? <a href="mailto:support@yourstore.com" className="text-primary hover:underline">Contact support</a>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Success;