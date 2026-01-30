import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Truck, CreditCard, UtensilsCrossed } from 'lucide-react';
import { menuItems } from '@/data/menuItems';
import { Header } from '@/components/Header';
import { MenuCard } from '@/components/MenuCard';
import { CartSidebar } from '@/components/CartSidebar';
import { CheckoutModal } from '@/components/CheckoutModal';
import { OrderTracking } from '@/components/OrderTracking';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const Index = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const { currentOrder } = useCart();

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderPlaced = () => {
    setTrackingOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header 
        onCartClick={() => setCartOpen(true)} 
        onTrackingClick={() => setTrackingOpen(true)}
      />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 animate-bounce-subtle">
            <Sparkles className="w-4 h-4" />
            🔥 Hot & Fresh — Order Now!
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Good Food, Good Mood 🍕
            <br />
            <span className="text-gradient-primary">Taste the Happiness!</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            Life is too short for boring meals! Dive into our chef-crafted dishes made with 
            love, fresh ingredients, and a sprinkle of joy.
          </p>
          
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">⚡ 30 min delivery</span>
            <span className="flex items-center gap-1">⭐ 4.9 rating</span>
            <span className="flex items-center gap-1">❤️ 10K+ happy foodies</span>
          </div>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Button
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="shadow-primary"
            >
              Browse Menu
            </Button>
            <Button variant="outline" onClick={() => setTrackingOpen(true)}>
              Track Order
            </Button>
          </div>
        </motion.section>

        {/* Featured Carousel */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-2"
          >
            Featured Picks
            <Star className="w-5 h-5 text-warning" />
          </motion.h2>

          <Carousel className="w-full">
            <CarouselContent>
              {menuItems.slice(0, 5).map((item) => (
                <CarouselItem key={item.id} className="sm:basis-1/2 lg:basis-1/3">
                  <Card className="overflow-hidden hover:shadow-card-hover transition-shadow">
                    <div className="h-40 w-full overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl">{item.name}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-2 flex items-center justify-between">
                      <Badge variant="secondary">{item.category}</Badge>
                      <span className="font-semibold">${item.price.toFixed(2)}</span>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </section>

        {/* Menu Grid */}
        <section id="menu">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6"
          >
            Our Menu
          </motion.h2>
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[...new Set(menuItems.map((i) => i.category))].map((cat) => (
              <Badge key={cat} variant="outline" className="px-3 py-1">
                {cat}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mt-14">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6"
          >
            How it works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-card-hover transition-shadow">
              <CardHeader className="flex-row items-center gap-3">
                <UtensilsCrossed className="w-6 h-6 text-primary" />
                <CardTitle>Choose your meal</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Explore a wide variety of freshly prepared dishes and pick your favorites.
              </CardContent>
            </Card>
            <Card className="hover:shadow-card-hover transition-shadow">
              <CardHeader className="flex-row items-center gap-3">
                <CreditCard className="w-6 h-6 text-primary" />
                <CardTitle>Secure checkout</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Fast and secure payments with transparent pricing and instant order confirmation.
              </CardContent>
            </Card>
            <Card className="hover:shadow-card-hover transition-shadow">
              <CardHeader className="flex-row items-center gap-3">
                <Truck className="w-6 h-6 text-primary" />
                <CardTitle>Quick delivery</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Our couriers deliver your meal hot and fresh, right to your door.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-14 mb-6">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6"
          >
            Loved by Foodies
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Aarav', quote: 'Best pizza in town and delivery was super fast!' },
              { name: 'Priya', quote: 'Fresh ingredients and generous portions—highly recommend FoodFlow.' },
              { name: 'Rahul', quote: 'Smooth checkout, real-time tracking, and amazing taste.' },
            ].map((t) => (
              <Card key={t.name} className="hover:shadow-card-hover transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-warning" />
                    <CardTitle className="text-lg">{t.name}</CardTitle>
                  </div>
                  <CardDescription>Verified Customer</CardDescription>
                </CardHeader>
                <CardContent className="text-muted-foreground">“{t.quote}”</CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Cart Sidebar */}
      <CartSidebar 
        open={cartOpen} 
        onOpenChange={setCartOpen}
        onCheckout={handleCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Order Tracking */}
      <OrderTracking
        open={trackingOpen}
        onOpenChange={setTrackingOpen}
      />

      {/* Floating Cart Button (Mobile) */}
      {!cartOpen && !currentOrder && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 md:hidden"
        >
          <button
            onClick={() => setCartOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-primary shadow-primary flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Index;
