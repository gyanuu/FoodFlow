import { motion } from 'framer-motion';
import { Check, Clock, ChefHat, Truck, Home, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { OrderStatus } from '@/types/order';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface OrderTrackingProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusSteps: { status: OrderStatus; icon: typeof Clock; label: string }[] = [
  { status: 'Order Received', icon: Clock, label: 'Order Received' },
  { status: 'Preparing', icon: ChefHat, label: 'Preparing Your Food' },
  { status: 'Out for Delivery', icon: Truck, label: 'Out for Delivery' },
  { status: 'Delivered', icon: Home, label: 'Delivered' },
];

export function OrderTracking({ open, onOpenChange }: OrderTrackingProps) {
  const { currentOrder, clearOrder } = useCart();

  if (!currentOrder) return null;

  const currentStepIndex = statusSteps.findIndex(
    (step) => step.status === currentOrder.status
  );

  const handleClose = () => {
    if (currentOrder.status === 'Delivered') {
      clearOrder();
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Order #{currentOrder.id.slice(-8)}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6">
          {/* Status Timeline */}
          <div className="relative">
            {statusSteps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const Icon = step.icon;

              return (
                <div key={step.status} className="flex gap-4 pb-8 last:pb-0">
                  {/* Timeline Line */}
                  <div className="relative flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ 
                        scale: isCurrent ? 1.1 : 1, 
                        opacity: 1,
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`
                        w-10 h-10 rounded-full flex items-center justify-center z-10
                        ${isCompleted 
                          ? 'bg-gradient-primary text-primary-foreground shadow-primary' 
                          : 'bg-secondary text-muted-foreground'
                        }
                        ${isCurrent ? 'animate-pulse-soft ring-4 ring-primary/20' : ''}
                      `}
                    >
                      {isCompleted && index < currentStepIndex ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </motion.div>
                    
                    {index < statusSteps.length - 1 && (
                      <div className="flex-1 w-0.5 bg-border mt-2">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ 
                            height: isCompleted && index < currentStepIndex ? '100%' : '0%' 
                          }}
                          transition={{ duration: 0.5, delay: index * 0.2 }}
                          className="w-full bg-primary"
                        />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <h4 className={`font-medium ${isCurrent ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                      </h4>
                      {isCurrent && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-sm text-muted-foreground mt-1"
                        >
                          {step.status === 'Order Received' && 'We have received your order!'}
                          {step.status === 'Preparing' && 'Our chefs are preparing your delicious meal'}
                          {step.status === 'Out for Delivery' && 'Your order is on its way to you'}
                          {step.status === 'Delivered' && 'Enjoy your meal!'}
                        </motion.p>
                      )}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Details */}
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="font-medium mb-3">Delivery Details</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{currentOrder.deliveryDetails.name}</p>
              <p>{currentOrder.deliveryDetails.address}</p>
              <p>{currentOrder.deliveryDetails.phone}</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-4 bg-secondary/50 rounded-xl p-4">
            <div className="space-y-2 text-sm">
              {currentOrder.items.map((item) => (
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
                <span className="text-primary">${currentOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {currentOrder.status === 'Delivered' && (
            <Button
              onClick={handleClose}
              className="w-full mt-6 bg-gradient-primary text-primary-foreground shadow-primary hover:opacity-90 transition-opacity"
            >
              Order Again
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
