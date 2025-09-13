import { useState, useMemo } from 'react';
import { Container, Box, Grid } from '@mui/material';
import { dishes } from './data/mockDishes';
import Header from './components/Header';
import DishList from './components/DishList';
import Filters from './components/Filters';
import IngredientModal from './components/IngredientModal';
import SelectedDishSummary from './components/SelectedDishSummary';
import './App.css';

function App() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);
  
  // Save selections to localStorage
  const saveSelections = (selections) => {
    localStorage.setItem('selectedDishes', JSON.stringify(selections));
  };

  // Filtering logic
  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      const matchesCategory = dish.mealType === selectedCategory;
      const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dish.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesVegFilter = !vegOnly || dish.type === 'VEG';
      
      return matchesCategory && matchesSearch && matchesVegFilter;
    });
  }, [selectedCategory, searchTerm, vegOnly]);

  // Event handlers
  const handleCategoryChange = (_, newValue) => {
    setSelectedCategory(newValue);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleVegOnlyToggle = () => {
    setVegOnly(!vegOnly);
  };

  const handleDishSelect = (dishId) => {
    setSelectedDishes(prev => {
      const isSelected = prev.includes(dishId);
      if (isSelected) {
        return prev.filter(id => id !== dishId);
      }
      return [...prev, dishId];
    });
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const mealTypes = ['STARTER', 'MAIN COURSE', 'SIDES', 'DESSERT'];

  return (
    <div className="App">
      <Header />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} md={8} lg={9}>
            <Box>
              {/* Filters */}
              <Filters
                activeCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                vegOnly={vegOnly}
                onVegOnlyChange={handleVegOnlyToggle}
              />

              {/* Dish List */}
              <DishList
                dishes={filteredDishes}
                selectedDishes={selectedDishes}
                onAddDish={handleDishSelect}
                onRemoveDish={handleDishSelect}
                onViewIngredients={handleViewIngredients}
              />
            </Box>
          </Grid>

          {/* Selection Summary Sidebar */}
          <Grid item xs={12} md={4} lg={3}>
            <SelectedDishSummary
              selectedDishes={selectedDishes}
              dishes={dishes}
              onRemoveDish={handleDishSelect}
            />
          </Grid>

          {/* Ingredients Modal */}
          <IngredientModal
            open={isModalOpen}
            dish={currentDish}
            onClose={() => setIsModalOpen(false)}
          />
        </Grid>
      </Container>
    </div>
  );
}

export default App;
