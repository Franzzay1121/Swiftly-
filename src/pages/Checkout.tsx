import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/lib/cart-context';
import { Trash2, Plus, Minus, ShieldCheck, CreditCard, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

const DELIVERY_FEE = 15.00;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card'>('momo');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    momoNumber: '',
    momoProvider: 'mtn',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const grandTotal = total + DELIVERY_FEE;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    setLoading(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    
    // Generate order reference
    const orderRef = `SW${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    navigate('/confirmation', { state: { orderRef, total: grandTotal } });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some products to get started</p>
            <Button onClick={() => navigate('/products')}>Browse Products</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold mb-8"
          >
            Checkout
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-2 space-y-6"
              >
                {/* Cart Items */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">GH₵ {item.price.toFixed(2)}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">GH₵ {(item.price * item.quantity).toFixed(2)}</p>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-2 h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Delivery Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Delivery Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          placeholder="024 123 4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Delivery Location</Label>
                      <Input
                        id="location"
                        placeholder="Osu, Accra"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      Secure Payment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Payment Method Toggle */}
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('momo')}
                        className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                          paymentMethod === 'momo'
                            ? 'border-primary bg-secondary'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Smartphone className="h-6 w-6 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Mobile Money</p>
                          <p className="text-xs text-muted-foreground">MTN, Vodafone, AirtelTigo</p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                          paymentMethod === 'card'
                            ? 'border-primary bg-secondary'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <CreditCard className="h-6 w-6 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Debit/Credit Card</p>
                          <p className="text-xs text-muted-foreground">Visa, Mastercard</p>
                        </div>
                      </button>
                    </div>

                    {/* Mobile Money Fields */}
                    {paymentMethod === 'momo' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label>Mobile Money Provider</Label>
                          <div className="flex gap-2">
                            {['mtn', 'vodafone', 'airteltigo'].map((provider) => (
                              <button
                                key={provider}
                                type="button"
                                onClick={() => setFormData({ ...formData, momoProvider: provider })}
                                className={`flex-1 rounded-lg border-2 py-2 px-3 text-sm font-medium capitalize transition-all ${
                                  formData.momoProvider === provider
                                    ? 'border-primary bg-secondary'
                                    : 'border-border hover:border-primary/50'
                                }`}
                              >
                                {provider === 'airteltigo' ? 'AirtelTigo' : provider.charAt(0).toUpperCase() + provider.slice(1)}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="momoNumber">Mobile Money Number</Label>
                          <Input
                            id="momoNumber"
                            placeholder="024 123 4567"
                            value={formData.momoNumber}
                            onChange={(e) => setFormData({ ...formData, momoNumber: e.target.value })}
                            required={paymentMethod === 'momo'}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Card Fields */}
                    {paymentMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                            required={paymentMethod === 'card'}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="cardExpiry">Expiry Date</Label>
                            <Input
                              id="cardExpiry"
                              placeholder="MM/YY"
                              value={formData.cardExpiry}
                              onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                              required={paymentMethod === 'card'}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardCvv">CVV</Label>
                            <Input
                              id="cardCvv"
                              placeholder="123"
                              type="password"
                              maxLength={4}
                              value={formData.cardCvv}
                              onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value })}
                              required={paymentMethod === 'card'}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Order Total */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Order Total</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>GH₵ {total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Delivery Fee</span>
                        <span>GH₵ {DELIVERY_FEE.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-border pt-2">
                        <div className="flex justify-between font-semibold text-lg">
                          <span>Total</span>
                          <span className="text-primary">GH₵ {grandTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant={paymentMethod === 'momo' ? 'momo' : 'card'}
                      size="lg"
                      className="w-full"
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : `Pay GH₵ ${grandTotal.toFixed(2)}`}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      By placing this order, you agree to our Terms & Conditions
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
