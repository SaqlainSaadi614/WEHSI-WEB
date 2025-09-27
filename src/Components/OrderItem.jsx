import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const OrderItem = ({ item, station, color /* you can ignore color or choose palette*/ }) => {
  return (
    <Paper elevation={1} sx={{ p: 2, mb: 1 }}>
      <Box display="flex" justifyContent="space-between">
        <Box>
          <Typography variant="subtitle1">{item.emoji} {item.name}</Typography>
          {item.desc && <Typography variant="body2" color="text.secondary">{item.desc}</Typography>}
        </Box>
        <Box textAlign="right">
          <Typography variant="body2">Qty: {item.quantity || item.qty}</Typography>
          {station && <Typography variant="caption">{station}</Typography>}
        </Box>
      </Box>
    </Paper>
  );
};

export default OrderItem;
