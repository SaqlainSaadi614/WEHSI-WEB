import React, { useState, useContext } from 'react';
import MenuCategoryTabs from './MenuCategoryTabs';
import MenuItems from './MenuItems';
import QuantityModal from './QuantityModal';
import { OrderContext } from '../../context/OrderContext';
import { Grid, Typography, Box } from '@mui/material';
import Cart from './Cart'; // Import Cart here
import Clock from '../../components/Clock';


const sampleMenu = [
  {
    category: 'Burgers',
    items: [
      { id: 'wehshi', name: 'Wehshi', price: 830, img: '/images/burgers/wehshi.jpg' },
      { id: 'fillet', name: 'Fillet', price: 830, img: '/images/burgers/fillet.jpg' },
    ],
  },
  {
    category: 'Wraps',
    items: [
      { id: 'large-nugg-wrap', name: 'Large Nugg Wrap', price: 1030, img: '/images/wraps/large-nugg.jpg' },
      { id: 'small-nugg-wrap', name: 'Small Nugg Wrap', price: 730, img: '/images/wraps/small-nugg.jpg' },
      { id: 'small-wrap', name: 'Small Wrap', price: 730, img: '/images/wraps/small-wrap.jpg' },
      { id: 'tortilla-wrap', name: 'Tortilla Wrap', price: 1030, img: '/images/wraps/tortilla.jpg' },
    ],
  },
  {
    category: 'Nuggets',
    items: [
      { id: 'simple-nuggets', name: 'Simple Nuggets', price: 610, img: '/images/nuggets/simple.jpg' },
      { id: 'rami-nuggets', name: 'Rami Nuggets', price: 650, img: '/images/nuggets/rami.jpg' },
    ],
  },
  {
    category: 'Wings',
    items: [
      { id: 'crispy-wings', name: 'Crispy Wings', price: 700, img: '/images/wings/crispy.jpg' },
      { id: 'gochu-wings', name: 'Gochu Wings', price: 750, img: '/images/wings/gochu.jpg' },
      { id: 'ramii-wings', name: 'Ramii Wings', price: 750, img: '/images/wings/ramii.jpg' },
    ],
  },
  {
    category: 'Fries',
    items: [
      { id: 'small-fries', name: 'Small Fries', price: 180, img: '/images/fries/small.jpg' },
      { id: 'large-fries', name: 'Large Fries', price: 200, img: '/images/fries/large.jpg' },
      { id: 'wailaiti-fries', name: 'Wailaiti Fries', price: 210, img: '/images/fries/wailaiti.jpg' },
      { id: 'desi-fries', name: 'Desi Fries', price: 210, img: '/images/fries/desi.jpg' },
    ],
  },
  {
    category: 'Drinks',
    subcategories: [
      {
        name: 'Lemonade',
        items: [
          { id: 'wild-berry', name: 'Wild Berry', price: 400, img: '/images/drinks/lemonade/wildberry.jpg' },
          { id: 'golden-hour', name: 'Golden Hour', price: 400, img: '/images/drinks/lemonade/goldenhour.jpg' },
          { id: 'mint', name: 'Mint', price: 200, img: '/images/drinks/lemonade/mint.jpg' },
          { id: 'classic', name: 'Classic', price: 200, img: '/images/drinks/lemonade/classic.jpg' },
          { id: 'slurp', name: 'Slurp', price: 400, img: '/images/drinks/lemonade/slurp.jpg' },
          { id: 'sunset', name: 'Sunset', price: 400, img: '/images/drinks/lemonade/sunset.jpg' },
        ],
      },
      {
        name: 'Cold Drinks',
        items: [
          { id: 'water', name: 'Water', price: 60, img: '/images/drinks/colddrinks/water.jpg' },
          { id: 'coke-large', name: 'Coke Large', price: 200, img: '/images/drinks/colddrinks/coke-large.jpg' },
          { id: 'coke-small', name: 'Coke Small', price: 170, img: '/images/drinks/colddrinks/coke-small.jpg' },
          { id: 'sprite-large', name: 'Sprite Large', price: 200, img: '/images/drinks/colddrinks/sprite-large.jpg' },
          { id: 'sprite-small', name: 'Sprite Small', price: 170, img: '/images/drinks/colddrinks/sprite-small.jpg' },
          { id: 'fanta-large', name: 'Fanta Large', price: 200, img: '/images/drinks/colddrinks/fanta-large.jpg' },
          { id: 'coke-fountain-large', name: 'Coke Fountain Large', price: 200, img: '/images/drinks/colddrinks/coke-fountain-large.jpg' },
          { id: 'coke-fountain-small', name: 'Coke Fountain Small', price: 170, img: '/images/drinks/colddrinks/coke-fountain-small.jpg' },
        ],
      },
    ],
  },
];

const categories = [
  { id: 'Burgers', name: 'Burgers', img: '/images/icons/burgers.png' },
  { id: 'Wraps', name: 'Wraps', img: '/images/icons/wraps.png' },
  { id: 'Nuggets', name: 'Nuggets', img: '/images/icons/nuggets.png' },
  { id: 'Wings', name: 'Wings', img: '/images/icons/wings.png' },
  { id: 'Fries', name: 'Fries', img: '/images/icons/fries.png' },
  { id: 'Drinks', name: 'Drinks', img: '/images/icons/drinks.png' },
];


const MenuScreen = ({ onNext }) => {
  const { cart, setCart, setOrderDetails } = useContext(OrderContext);
  const [activeCategory, setActiveCategory] = useState('Burgers');
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const getItemsForCategory = () => {
    const categoryData = sampleMenu.find((cat) => cat.category === activeCategory);
    if (!categoryData) return [];

    if (activeCategory === 'Drinks' && categoryData.subcategories) {
      // Flatten subcategories items and add subcategory name
      return categoryData.subcategories.flatMap((subcat) =>
        subcat.items.map((item) => ({ ...item, subcategory: subcat.name }))
      );
    }
    return categoryData.items;
  };

  const openModal = (item) => {
    setSelectedItem(item);
    setQuantity(1);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setQuantity(1);
  };

  const addToCart = (item, qty) => {
    const exist = cart.find((c) => c.id === item.id);
    if (exist) {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + qty } : c
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: qty }]);
    }
    closeModal();
  };

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      setCart(cart.filter((c) => c.id !== itemId));
    } else {
      setCart(
        cart.map((c) => (c.id === itemId ? { ...c, quantity: newQty } : c))
      );
    }
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    }

    const subtotal = cart.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    setOrderDetails({
      items: cart,
      subtotal,
      tax,
      total,
      status: 'Pending',
    });

    if (onNext) onNext();
  };

  return (
    <Box>
      <Box
        mb={4}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h4">WEHSI WEB — Order Menu</Typography>
        <Clock />
      </Box>

      <Grid container spacing={2}>
        {/* Menu and categories */}
        <Grid item xs={12} md={8}>
          <MenuCategoryTabs
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <Box mt={2}>
            <MenuItems
              items={getItemsForCategory()}
              onItemSelect={openModal}
              activeCategory={activeCategory}
            />
          </Box>
        </Grid>

        {/* Cart */}
        <Grid item xs={12} md={4}>
          <Cart
            cart={cart}
            updateQuantity={updateQuantity}
            onPlaceOrder={handlePlaceOrder}
          />
        </Grid>
      </Grid>

      {/* Quantity selection modal */}
      {selectedItem && (
        <QuantityModal
          item={selectedItem}
          quantity={quantity}
          setQuantity={setQuantity}
          onAddToCart={addToCart}
          onClose={closeModal}
        />
      )}
    </Box>
  );
};

export default MenuScreen;