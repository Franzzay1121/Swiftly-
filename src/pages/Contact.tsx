import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+233 55 246 1603',
    description: 'Mon-Sat 8am to 8pm',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'hello@swiftdeliver.com',
    description: 'We reply within 24 hours',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Accra, Ghana',
    description: 'Osu, Oxford Street, Sempoa ',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: '8:00 AM - 8:00 PM',
    description: 'Monday to Saturday',
  },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    toast.success('Message sent! We\'ll get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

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
                Get in <span className="text-gradient">Touch</span>
              </h1>
              <p className="mt-4 text-muted-foreground text-lg">
                Have questions or need help? We're here for you. Reach out anytime.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  {contactInfo.map((item, index) => (
                    <Card key={index} variant="interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="rounded-xl bg-gradient-hero p-3">
                            <item.icon className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">{item.title}</p>
                            <p className="font-medium">{item.value}</p>
                            <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <Card className="bg-[hsl(142,70%,45%)]/10 border-[hsl(142,70%,45%)]/20">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-[hsl(142,70%,45%)] p-3">
                        <MessageCircle className="h-6 w-6 text-[hsl(0,0%,100%)]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-semibold">Quick Support on WhatsApp</h3>
                        <p className="text-sm text-muted-foreground">Get instant help from our support team</p>
                      </div>
                      <a
                        href="https://wa.me/+233552461603"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="default" className="bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)]">
                          Chat Now
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input id="name" placeholder="Your name" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="franzzayd@email.com" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone (Optional)</Label>
                        <Input id="phone" placeholder="055 426 1603" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="How can we help?" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us more about your inquiry..."
                          rows={5}
                          required
                        />
                      </div>
                      <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                        {loading ? 'Sending...' : (
                          <>
                            Send Message
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
