import React, { useContext } from 'react';
import { Box, Typography, Button, Divider } from '@mui/material';
import OrderItem from '../components/OrderItem';
import { OrderContext } from '../context/OrderContext';

const DispatcherScreen = ({ onServe }) => {
  const { orderDetails, clearOrder } = useContext(OrderContext);
  if (!orderDetails) {
    return <Typography>No order</Typography>;
  }

  const handleServe = () => {
    onServe();
    clearOrder();
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dispatch Center</Typography>
      <Typography variant="subtitle1" gutterBottom>
        Ready Orders for Delivery / Service
      </Typography>

      <Divider sx={{ mb: 2 }} />
      {orderDetails.items.map((it) => (
        <OrderItem key={it.id} item={it} />
      ))}

      <Button variant="contained" color="secondary" fullWidth sx={{ mt: 2 }} onClick={handleServe}>
        Serve / Deliver
      </Button>
    </Box>
  );
};

export default DispatcherScreen;
