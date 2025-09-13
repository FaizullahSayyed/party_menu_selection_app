import React from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Chip,
  Divider
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

const SelectedDishSummary = ({ selectedDishes, dishes, onRemoveDish }) => {
  const selectedDishDetails = dishes.filter(dish => selectedDishes.includes(dish.id));
  
  const countByCategory = selectedDishDetails.reduce((acc, dish) => {
    acc[dish.mealType] = (acc[dish.mealType] || 0) + 1;
    return acc;
  }, {});

  if (selectedDishes.length === 0) {
    return (
      <Paper 
        elevation={3} 
        sx={{ 
          position: 'sticky',
          top: '80px',
          p: 2,
          mb: 2,
          borderRadius: 2
        }}
      >
        <Typography variant="subtitle1" align="center" color="text.secondary">
          No dishes selected yet
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper 
      elevation={3} 
      sx={{ 
        position: 'sticky',
        top: '80px',
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <Box sx={{ bgcolor: 'primary.main', p: 2, color: 'white' }}>
        <Typography variant="h6">
          Selected Dishes ({selectedDishes.length})
        </Typography>
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Category Summary */}
        <Box sx={{ mb: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {Object.entries(countByCategory).map(([category, count]) => (
            <Chip
              key={category}
              label={`${category}: ${count}`}
              size="small"
              variant="outlined"
            />
          ))}
        </Box>

        <Divider sx={{ my: 1 }} />

        {/* Dish List */}
        <List dense>
          {selectedDishDetails.map((dish) => (
            <ListItem
              key={dish.id}
              secondaryAction={
                <IconButton 
                  edge="end" 
                  aria-label="delete"
                  onClick={() => onRemoveDish(dish.id)}
                  size="small"
                >
                  <DeleteOutlineIcon />
                </IconButton>
              }
            >
              <ListItemText
                primary={dish.name}
                secondary={dish.type}
                primaryTypographyProps={{
                  variant: 'body2',
                  fontWeight: 500
                }}
                secondaryTypographyProps={{
                  variant: 'caption'
                }}
              />
            </ListItem>
          ))}
        </List>

        {/* Summary Footer */}
        <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="subtitle2" color="text.secondary">
            Total Items: {selectedDishes.length}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default SelectedDishSummary;