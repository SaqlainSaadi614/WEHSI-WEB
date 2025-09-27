import React, { createContext, useState } from 'react';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [cart, setCart] = useState([]);  
  const [orderDetails, setOrderDetails] = useState(null);

  const clearOrder = () => {
    setCart([]);
    setOrderDetails(null);
  };

  return (
    <OrderContext.Provider
      value={{
        cart,
        setCart,
        orderDetails,
        setOrderDetails,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
