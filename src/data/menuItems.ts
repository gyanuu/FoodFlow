import pizzaImage from '@/assets/pizza.jpg';
import burgerImage from '@/assets/burger.jpg';
import sushiImage from '@/assets/sushi.jpg';
import saladImage from '@/assets/salad.jpg';
import pastaImage from '@/assets/pasta.jpg';
import tacosImage from '@/assets/tacos.jpg';
import { MenuItem } from '@/types/order';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, San Marzano tomatoes, basil, and extra virgin olive oil on our house-made dough',
    price: 16.99,
    image: pizzaImage,
    category: 'Pizza',
  },
  {
    id: '2',
    name: 'Classic Cheeseburger',
    description: 'Angus beef patty, aged cheddar, lettuce, tomato, pickles, and our secret sauce on a brioche bun',
    price: 14.99,
    image: burgerImage,
    category: 'Burgers',
  },
  {
    id: '3',
    name: 'Salmon Sushi Platter',
    description: 'Premium salmon nigiri and maki rolls with wasabi, pickled ginger, and soy sauce',
    price: 24.99,
    image: sushiImage,
    category: 'Japanese',
  },
  {
    id: '4',
    name: 'Caesar Salad',
    description: 'Crisp romaine, shaved parmesan, house-made croutons, and creamy Caesar dressing',
    price: 11.99,
    image: saladImage,
    category: 'Salads',
  },
  {
    id: '5',
    name: 'Carbonara Pasta',
    description: 'Al dente spaghetti with crispy pancetta, egg yolk, pecorino Romano, and black pepper',
    price: 18.99,
    image: pastaImage,
    category: 'Pasta',
  },
  {
    id: '6',
    name: 'Street Tacos',
    description: 'Three corn tortillas with seasoned beef, fresh pico de gallo, guacamole, and lime',
    price: 13.99,
    image: tacosImage,
    category: 'Mexican',
  },
];
