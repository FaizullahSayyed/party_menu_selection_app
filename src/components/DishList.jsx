import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import DishCard from './DishCard';

const DishList = ({ 
  dishes, 
  onAddDish, 
  onRemoveDish, 
  selectedDishes, 
  onViewIngredients 
}) => {
  if (!dishes.length) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '200px'
      }}>
        <Typography variant="h6" color="text.secondary">
          No dishes found matching your criteria
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {dishes.map((dish) => (
        <Grid item xs={12} sm={6} md={4} key={dish.id}>
          <DishCard 
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            onAddDish={onAddDish}
            onRemoveDish={onRemoveDish}
            onViewIngredients={onViewIngredients}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default DishList;