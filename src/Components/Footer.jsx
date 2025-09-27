import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'primary.main',
        color: '#fff',
        py: 2,
        textAlign: 'center',
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
      }}
    >
      <Typography variant="body2">
        WEHSI WEB — Designed & Developed by FS Developers © {new Date().getFullYear()} | All Rights Reserved
      </Typography>
    </Box>
  );
};

export default Footer;
