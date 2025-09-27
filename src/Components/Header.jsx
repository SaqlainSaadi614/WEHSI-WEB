import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import Clock from './Clock';

const Header = () => {
  return (
    <AppBar position="static" color="primary" elevation={2}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          WEHSI WEB – Restaurant Ordering System
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button component={RouterLink} to="/" color="inherit">
            Home
          </Button>
          <Button component={RouterLink} to="/menu" color="inherit">
            Menu
          </Button>
          <Button component={RouterLink} to="/cart" color="inherit">
            Cart
          </Button>
        </Box>

        <Clock />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
