import { motion } from 'framer-motion';
import { ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onCartClick: () => void;
  onTrackingClick: () => void;
}

export function Header({ onCartClick, onTrackingClick }: HeaderProps) {
  const { itemCount, currentOrder } = useCart();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-primary">
            <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/orders" className="hidden md:block">
            <Button variant="ghost" size="sm">Orders</Button>
          </Link>
          {currentOrder && (
            <Button
              variant="outline"
              size="sm"
              onClick={onTrackingClick}
              className="relative"
            >
              <span className="hidden sm:inline mr-2">Track Order</span>
              <span className="sm:hidden">Track</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
            </Button>
          )}

          <Button
            variant="outline"
            size="icon"
            onClick={onCartClick}
            className="relative"
          >
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center"
              >
                {itemCount}
              </motion.span>
            )}
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
