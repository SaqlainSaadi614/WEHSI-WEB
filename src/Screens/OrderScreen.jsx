import React, { useContext } from 'react';
import Cart from './Cart'; 
import { OrderContext } from '../../context/OrderContext';
import { Box, Typography } from '@mui/material';
import Clock from '../../components/Clock';

const OrderScreen = ({ onBackToMenu, onPlaceOrder }) => {
  const { cart, setCart, setOrderDetails } = useContext(OrderContext);

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      setCart(cart.filter(c => c.id !== itemId));
    } else {
      setCart(cart.map(c => (c.id === itemId ? { ...c, quantity: newQty } : c)));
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
    if (onPlaceOrder) onPlaceOrder();
  };

  return (
    <Box>
      <Box mb={4} display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">WEHSI WEB — Your Order</Typography>
        <Clock />
      </Box>

      <Cart
        cart={cart}
        updateQuantity={updateQuantity}
        onPlaceOrder={handlePlaceOrder}
      />

      <Box mt={2} display="flex" justifyContent="space-between">
        <button onClick={onBackToMenu}>Back to Menu</button>
      </Box>
    </Box>
  );
};

export default OrderScreen;
