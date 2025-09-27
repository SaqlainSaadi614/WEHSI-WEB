import React from 'react';
import {
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

const Cart = ({
  cart,
  updateQuantity,
  onPlaceOrder,
}) => {
  const getCartTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Paper sx={{ p: 2, position: 'sticky', top: 20 }}>
      <Typography variant="h6" gutterBottom>
        🛒 Your Order
        {cart.length > 0 && (
          <Typography
            component="span"
            variant="caption"
            sx={{ ml: 1, backgroundColor: 'green.light', px: 1, borderRadius: 1 }}
          >
            {cart.reduce((t, it) => t + it.quantity, 0)}
          </Typography>
        )}
      </Typography>

      {cart.length === 0 ? (
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">Your cart is empty</Typography>
        </Box>
      ) : (
        <>
          <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
            {cart.map((item) => (
              <Box
                key={item.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Box>
                  <Typography>
                    {item.emoji} {item.name}
                  </Typography>
                  <Typography variant="caption">
                    {item.price} PKR each (incl. 16% GST)
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ px: 1 }}>{item.quantity}</Typography>
                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box display="flex" justifyContent="space-between" fontWeight="bold">
            <Typography>Total (incl. 16% GST):</Typography>
            <Typography color="primary">{getCartTotal().toFixed(0)} PKR</Typography>
          </Box>

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={onPlaceOrder}
          >
            Place Order
          </Button>
        </>
      )}
    </Paper>
  );
};

export default Cart;
