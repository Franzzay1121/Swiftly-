import { useLocation, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Package, Clock, ArrowRight } from 'lucide-react';

export default function ConfirmationPage() {
  const location = useLocation();
  const { orderRef, total } = location.state || {};

  if (!orderRef) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card variant="elevated" className="text-center">
              <CardContent className="pt-8 pb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-success/10 mb-6"
                >
                  <CheckCircle className="h-10 w-10 text-success" />
                </motion.div>

                <h1 className="font-display text-2xl font-bold text-foreground">
                  Payment Successful!
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Thank you for your order. We've received your payment.
                </p>

                <div className="mt-8 rounded-xl bg-secondary p-4">
                  <p className="text-sm text-muted-foreground">Order Reference</p>
                  <p className="mt-1 font-display text-2xl font-bold text-primary">{orderRef}</p>
                </div>

                <div className="mt-6 rounded-xl border border-border p-4 text-left space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Order Confirmed</p>
                      <p className="text-sm text-muted-foreground">
                        We're preparing your items for delivery
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-accent/20 p-2">
                      <Clock className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Estimated Delivery</p>
                      <p className="text-sm text-muted-foreground">
                        Within 2-4 hours after confirmation
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-sm text-muted-foreground">
                  Total Paid: <span className="font-semibold text-foreground">GH₵ {total?.toFixed(2)}</span>
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <Button asChild variant="hero" size="lg">
                    <Link to="/products">
                      Continue Shopping
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link to="/">Return to Home</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
