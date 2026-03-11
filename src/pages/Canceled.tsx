import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle, ShoppingBag, ArrowLeft, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const Canceled = () => {
  const [searchParams] = useSearchParams();
  const { setIsOpen } = useCart();

  useEffect(() => {
    // Auto-open cart when arriving at canceled page
    setIsOpen(true);
  }, [setIsOpen]);

  const handleContinueShopping = () => {
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <Card className="border-4 border-dashed border-red-300 shadow-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 text-center py-10 sm:py-12">
            <XCircle className="h-16 w-16 sm:h-20 sm:w-20 text-red-500 mx-auto mb-4 sm:mb-6" />
            <CardTitle className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight text-red-600 text-shadow-single">
              PAYMENT CANCELED 😔
            </CardTitle>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-red-700/90 max-w-xl mx-auto">
              No worries! Your payment was canceled and your cart items are still saved.
            </p>
          </CardHeader>

          <CardContent className="p-6 sm:p-8 space-y-8">
            {/* What Happened Section */}
            <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-200 shadow-inner">
              <h3 className="text-xl sm:text-2xl font-heading font-bold mb-6 text-red-800 flex items-center gap-3">
                <XCircle className="h-6 w-6 sm:h-7 sm:w-7" />
                What happened?
              </h3>

              <ul className="space-y-3 text-sm sm:text-base text-red-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span>You canceled the payment process</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span>No charges were made to your card</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span>Your shopping cart is still intact</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span>You can try again whenever you're ready</span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                variant="hero"
                size="lg"
                asChild
                className="w-full sm:flex-1"
                onClick={handleContinueShopping}
              >
                <Link to="/">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Continue Shopping
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:flex-1 border-2 border-red-300 hover:bg-red-50 text-red-700 hover:text-red-800"
                onClick={() => setIsOpen(true)}
              >
                <RefreshCw className="mr-2 h-5 w-5" />
                Review Cart & Try Again
              </Button>
            </div>

            {/* Footer message */}
            <div className="text-center text-sm sm:text-base text-muted-foreground mt-8 space-y-2">
              <p>
                Need help with your order?{" "}
                <a href="mailto:support@yourstore.com" className="text-red-600 hover:underline font-medium">
                  Contact support
                </a>
              </p>
              <p>
                Remember: You can always come back and complete your purchase later!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Canceled;