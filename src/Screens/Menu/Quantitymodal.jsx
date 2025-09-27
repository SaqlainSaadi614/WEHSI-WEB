import React from 'react';
import { Backdrop, Box, Typography, Button, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const QuantityModal = ({ item, quantity, setQuantity, onAddToCart, onClose }) => {
  return (
    <Backdrop open={true} sx={{ zIndex: 1300 }}>
      <Box
        sx={{
          backgroundColor: 'background.paper',
          p: 3,
          borderRadius: 2,
          width: 300,
          mx: 'auto',
        }}
      >
        <Typography variant="h4" align="center">
          {item.emoji}
        </Typography>
        <Typography variant="h6" align="center">
          {item.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          {item.description}
        </Typography>
        <Typography variant="subtitle1" color="primary" align="center" sx={{ my: 1 }}>
          {item.price} PKR each
        </Typography>

        <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
          <IconButton onClick={() => setQuantity(Math.max(1, quantity - 1))}>
            <RemoveIcon />
          </IconButton>
          <Typography variant="h6" sx={{ mx: 2 }}>
            {quantity}
          </Typography>
          <IconButton onClick={() => setQuantity(quantity + 1)}>
            <AddIcon />
          </IconButton>
        </Box>

        <Typography variant="subtitle2" align="center" gutterBottom>
          Total: {(item.price * quantity).toFixed(0)} PKR
        </Typography>

        <Box display="flex" justifyContent="space-between">
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="contained" onClick={() => onAddToCart(item, quantity)}>
            Add
          </Button>
        </Box>
      </Box>
    </Backdrop>
  );
};

export default QuantityModal;
