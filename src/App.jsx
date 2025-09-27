import React, { useState } from 'react';
import MenuScreen from './Screens/Menu/MenuScreen';
import CashierScreen from './Screens/CashierScreen';
import KitchenScreen from './Screens/KitchenScreen';
import DispatcherScreen from './Screens/DispatchScreen';
import Notification from './components/Notification';
import Footer from './components/Footer';
import { Box, Container } from '@mui/material';

function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [notificationVisible, setNotificationVisible] = useState(false);

  const goTo = (screen) => setCurrentScreen(screen);

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative', pb: 10 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        {currentScreen === 'menu' && (
          <MenuScreen onNext={() => goTo('cashier')} />
        )}
        {currentScreen === 'cashier' && (
          <CashierScreen onNext={() => goTo('kitchen')} />
        )}
        {currentScreen === 'kitchen' && (
          <KitchenScreen onNext={() => goTo('dispatcher')} />
        )}
        {currentScreen === 'dispatcher' && (
          <DispatcherScreen
            onServe={() => {
              setNotificationVisible(true);
              setTimeout(() => setNotificationVisible(false), 3000);
            }}
          />
        )}
        <Notification visible={notificationVisible} message="Order delivered to the customer" />
      </Container>
      <Footer />
    </Box>
  );
}

export default App;
