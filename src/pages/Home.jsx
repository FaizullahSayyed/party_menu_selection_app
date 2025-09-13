import React from 'react';
import { Typography, Container, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome to Party Menu Selection
        </Typography>
        <Typography variant="body1" paragraph>
          Plan your perfect party menu with our easy-to-use selection tool
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          size="large"
          onClick={() => navigate('/party-selection')}
        >
          Start Planning
        </Button>
      </Box>
    </Container>
  );
};

export default Home;