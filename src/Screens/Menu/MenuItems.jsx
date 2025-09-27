import React from 'react';
import { Grid, Card, CardContent, Typography, Button } from '@mui/material';

const MenuItems = ({ items, onItemSelect }) => {
  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item.id}>
          <Card>
            <CardContent>
              <Typography variant="h3" align="center">{item.emoji}</Typography>
              <Typography variant="h6">{item.name}</Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>{item.description}</Typography>
              <Typography variant="subtitle1" color="primary" gutterBottom>
                {item.price} PKR
              </Typography>
              <Button fullWidth variant="contained" onClick={() => onItemSelect(item)}>
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default MenuItems;
