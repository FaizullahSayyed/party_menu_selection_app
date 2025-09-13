import React from 'react';
import { 
  Box,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  FormControlLabel,
  Switch,
  Typography
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';

const Filters = ({ 
  activeCategory, 
  onCategoryChange, 
  searchTerm, 
  onSearchChange,
  vegOnly,
  onVegOnlyChange 
}) => {
  const categories = ['STARTER', 'MAIN COURSE', 'SIDES', 'DESSERT'];

  return (
    <Box sx={{ mb: 4 }}>
      {/* Category Selection */}
      <Box sx={{ mb: 3 }}>
        <ToggleButtonGroup
          value={activeCategory}
          exclusive
          onChange={(e, newValue) => onCategoryChange(newValue)}
          aria-label="dish categories"
          sx={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            '& .MuiToggleButton-root': {
              flex: '1 1 auto',
              minWidth: '120px'
            }
          }}
        >
          {categories.map((category) => (
            <ToggleButton 
              key={category} 
              value={category}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                    color: 'white',
                  },
                },
              }}
            >
              <Typography variant="button">{category}</Typography>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {/* Search and Veg Filter */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <TextField
          fullWidth
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          variant="outlined"
          size="medium"
        />
        
        <FormControlLabel
          control={
            <Switch
              checked={vegOnly}
              onChange={(e) => onVegOnlyChange(e.target.checked)}
              color="primary"
            />
          }
          label="Veg Only"
          sx={{ whiteSpace: 'nowrap' }}
        />
      </Box>
    </Box>
  );
};

export default Filters;