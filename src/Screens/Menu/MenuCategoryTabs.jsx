import React from 'react';
import { Tabs, Tab, Box } from '@mui/material';

const MenuCategoryTabs = ({ categories, activeCategory, setActiveCategory }) => {
  const idx = categories.findIndex((c) => c.id === activeCategory);
  const handleChange = (_, newIndex) => setActiveCategory(categories[newIndex].id);

  return (
    <Box sx={{ mb: 2 }}>
      <Tabs value={idx} onChange={handleChange} variant="scrollable" scrollButtons="auto">
        {categories.map((cat) => (
          <Tab key={cat.id} label={` ${cat.name}`} />
        ))}
      </Tabs>
    </Box>
  );
};

export default MenuCategoryTabs;
