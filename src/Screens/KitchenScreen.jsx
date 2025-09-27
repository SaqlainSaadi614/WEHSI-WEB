import React, { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';
import { Box, Typography, Button, Divider } from '@mui/material';
import OrderItem from '../components/OrderItem';

const KitchenScreen = ({ onNext }) => {
  const { orderDetails } = useContext(OrderContext);
  if (!orderDetails) {
    return <Typography>No order</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Kitchen Dashboard</Typography>

      <Box sx={{ mb: 2 }}>
        <Typography variant="h6">Order Items</Typography>
        <Divider sx={{ my: 1 }} />
        {orderDetails.items.map((it) => (
          <OrderItem key={it.id} item={it} station={''} />
        ))}
      </Box>

      <Button variant="contained" color="primary" fullWidth onClick={onNext}>
        Mark as Ready
      </Button>
    </Box>
  );
};

export default KitchenScreen;
