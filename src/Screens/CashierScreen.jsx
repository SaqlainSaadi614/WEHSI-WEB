import React, { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Divider,
  Button,
} from '@mui/material';

const CashierScreen = ({ onNext }) => {
  const { orderDetails, clearOrder } = useContext(OrderContext);
  if (!orderDetails) {
    return <Typography>No order to show</Typography>;
  }

  const { items, subtotal, tax, total, status } = orderDetails;

  const handleVerify = () => {
    // Set payment verified
    orderDetails.status = 'Verified';
    onNext();
  };
  const handleReject = () => {
    if (window.confirm('Reject payment?')) {
      clearOrder();
      window.location.reload();
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Cashier</Typography>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">Order Breakdown</Typography>
          <Divider sx={{ my: 2 }} />

          {items.map((it) => (
            <Box key={it.id} display="flex" justifyContent="space-between" mb={1}>
              <Typography>{it.name} × {it.quantity}</Typography>
              <Typography>{(it.price * it.quantity).toFixed(0)} PKR</Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />
          <Box display="flex" justifyContent="space-between">
            <Typography>Subtotal:</Typography>
            <Typography>{subtotal.toFixed(0)} PKR</Typography>
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography>Tax (8%):</Typography>
            <Typography>{tax.toFixed(0)} PKR</Typography>
          </Box>
          <Box display="flex" justifyContent="space-between" fontWeight="bold" mt={2}>
            <Typography>Total:</Typography>
            <Typography color="primary">{total.toFixed(0)} PKR</Typography>
          </Box>

          <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
            Payment Status: {status}
          </Typography>
        </CardContent>
      </Card>

      <Box display="flex" gap={2}>
        <Button variant="contained" color="error" onClick={handleReject} fullWidth>
          Reject
        </Button>
        <Button variant="contained" color="success" onClick={handleVerify} fullWidth>
          Verify Payment
        </Button>
      </Box>
    </Box>
  );
};

export default CashierScreen;
