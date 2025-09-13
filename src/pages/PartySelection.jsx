import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  TextField,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';

const PartySelection = () => {
  const [partySize, setPartySize] = useState('');
  const [mealType, setMealType] = useState('lunch');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log({ partySize, mealType });
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Party Details
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Number of People"
              type="number"
              value={partySize}
              onChange={(e) => setPartySize(e.target.value)}
              margin="normal"
              required
              InputProps={{ inputProps: { min: 1 } }}
            />
            
            <FormControl component="fieldset" sx={{ mt: 2 }}>
              <FormLabel component="legend">Meal Type</FormLabel>
              <RadioGroup
                row
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
              >
                <FormControlLabel
                  value="lunch"
                  control={<Radio />}
                  label="Lunch"
                />
                <FormControlLabel
                  value="dinner"
                  control={<Radio />}
                  label="Dinner"
                />
              </RadioGroup>
            </FormControl>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3 }}
            >
              Continue to Menu Selection
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default PartySelection;