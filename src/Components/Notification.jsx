import React from 'react';
import { Box, Typography, Slide } from '@mui/material';

const Notification = ({ visible, message }) => {
  return (
    <Slide direction="down" in={visible} mountOnEnter unmountOnExit>
      <Box
        sx={{
          position: 'fixed',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'success.main',
          color: 'white',
          px: 4,
          py: 1.5,
          borderRadius: 2,
          zIndex: 1300,
          boxShadow: 3,
        }}
      >
        <Typography variant="subtitle1">{message}</Typography>
      </Box>
    </Slide>
  );
};

export default Notification;
