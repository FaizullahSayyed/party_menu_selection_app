import React from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button,
  Box,
  Chip
} from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const DishCard = ({ 
  dish, 
  onAddDish, 
  onRemoveDish, 
  isSelected, 
  onViewIngredients 
}) => {
  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={dish.image}
        alt={dish.name}
      />
      <Box 
        sx={{ 
          position: 'absolute', 
          top: 8, 
          right: 8,
          display: 'flex',
          gap: 1
        }}
      >
        <Chip
          label={dish.type}
          color={dish.type === 'VEG' ? 'success' : 'error'}
          size="small"
        />
      </Box>
      
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div">
          {dish.name}
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          {dish.description}
        </Typography>
        
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 'auto'
        }}>
          <Button
            variant="outlined"
            startIcon={<InfoOutlinedIcon />}
            onClick={() => onViewIngredients(dish)}
            size="small"
          >
            Ingredients
          </Button>
          
          <Button
            variant={isSelected ? "contained" : "outlined"}
            color={isSelected ? "error" : "primary"}
            onClick={() => isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id)}
            startIcon={isSelected ? <RemoveCircleOutlineIcon /> : <AddCircleOutlineIcon />}
            size="small"
          >
            {isSelected ? 'Remove' : 'Add'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DishCard;