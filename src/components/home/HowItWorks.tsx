import { motion } from 'framer-motion';
import { ShoppingBag, CreditCard, Truck, Check } from 'lucide-react';

const steps = [
  {
    icon: ShoppingBag,
    title: 'Browse & Select',
    description: 'Choose from our wide range of products and add them to your cart.',
  },
  {
    icon: CreditCard,
    title: 'Pay Securely',
    description: 'Complete your payment with Mobile Money or Debit/Credit Card.',
  },
  {
    icon: Truck,
    title: 'We Deliver',
    description: 'Sit back and relax while we bring your order to your doorstep.',
  },
  {
    icon: Check,
    title: 'Enjoy!',
    description: 'Receive your items and enjoy. It\'s that simple!',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Simple steps to get your items delivered quickly and securely.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              
              <div className="relative inline-flex">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-hero shadow-glow">
                  <step.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {index + 1}
                </span>
              </div>
              
              <h3 className="mt-6 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
