import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, Clock, MapPin, Shield, Package, CheckCircle } from 'lucide-react';

const deliveryFeatures = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Get your orders delivered within 2-4 hours in most areas.',
  },
  {
    icon: MapPin,
    title: 'Wide Coverage',
    description: 'We deliver across Accra, Tema, Kumasi, and surrounding areas.',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your items are handled with care and delivered safely.',
  },
  {
    icon: Package,
    title: 'Real-time Tracking',
    description: 'Track your order status via SMS updates.',
  },
];

const deliverySteps = [
  { step: 1, title: 'Order Placed', description: 'Your order is received and confirmed' },
  { step: 2, title: 'Preparing', description: 'Items are being packed for delivery' },
  { step: 3, title: 'Out for Delivery', description: 'Rider is on the way to your location' },
  { step: 4, title: 'Delivered', description: 'Items delivered to your doorstep' },
];

const coverageAreas = [
  'Accra (All areas)',
  'Tema',
  'Kumasi',
  'East Legon',
  'Osu',
  'Spintex',
  'Madina',
  'Kasoa',
  'Sempoa',
  'Nkwatia',
  'Nkawkaw',
];

export default function DeliveryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-secondary py-12 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h1 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">
                Delivery <span className="text-gradient">Information</span>
              </h1>
              <p className="mt-4 text-muted-foreground text-lg">
                Fast, reliable, and secure delivery service. We bring your orders right to your doorstep.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16">
          <div className="container">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {deliveryFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="interactive" className="h-full">
                    <CardContent className="pt-6 text-center">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-hero">
                        <feature.icon className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold">{feature.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How Delivery Works */}
        <section className="py-16 bg-gradient-surface">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl font-bold">
                How Delivery <span className="text-gradient">Works</span>
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              {deliverySteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 pb-8 last:pb-0"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                      {item.step}
                    </div>
                    {index < deliverySteps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-primary/20 mt-2" />
                    )}
                  </div>
                  <div className="pt-1">
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage Areas */}
        <section className="py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl font-bold">
                Delivery <span className="text-gradient">Coverage</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                We currently deliver to the following areas
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {coverageAreas.map((area, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2"
                      >
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">{area}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Card variant="flat" className="inline-block bg-accent/10 border border-accent/20">
                <CardContent className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-accent" />
                    <div className="text-left">
                      <p className="font-medium">Delivery Time Estimate</p>
                      <p className="text-sm text-muted-foreground">2-4 hours within Accra • Same day for other areas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
