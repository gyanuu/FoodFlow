import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MenuItem } from '@/types/order';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export function MenuCard({ item, index }: MenuCardProps) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground leading-tight">
            {item.name}
          </h3>
          <span className="shrink-0 text-sm font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
            {item.category}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            ${item.price.toFixed(2)}
          </span>
          
          <Button
            onClick={() => addItem(item)}
            size="sm"
            className="bg-gradient-primary text-primary-foreground shadow-primary hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
