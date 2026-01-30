import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Phone, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { DeliveryDetails } from '@/types/order';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOrderPlaced: () => void;
}

export function CheckoutModal({ open, onOpenChange, onOrderPlaced }: CheckoutModalProps) {
  const { items, total, placeOrder } = useCart();
  const [formData, setFormData] = useState<DeliveryDetails>({
    name: '',
    address: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Partial<DeliveryDetails>>({});

  const validate = () => {
    const newErrors: Partial<DeliveryDetails> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      placeOrder(formData);
      setFormData({ name: '', address: '', phone: '' });
      onOpenChange(false);
      onOrderPlaced();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Checkout</DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          {/* Order Summary */}
          <div className="bg-secondary/50 rounded-xl p-4 mb-6">
            <h3 className="font-medium mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Delivery Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                Full Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.name}
                </motion.p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                Delivery Address
              </Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Main St, City, State 12345"
                className={errors.address ? 'border-destructive' : ''}
              />
              {errors.address && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.address}
                </motion.p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91-1234567890"
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.phone}
                </motion.p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-primary text-primary-foreground shadow-primary hover:opacity-90 transition-opacity h-12 text-base font-semibold mt-6"
            >
              Place Order
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
