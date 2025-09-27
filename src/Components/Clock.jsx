import React, { useEffect, useState } from 'react';
import { Typography } from '@mui/material';

const Clock = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <Typography variant="body1">
      {now.toLocaleTimeString('en-US', { hour12: true })}
    </Typography>
  );
};

export default Clock;
