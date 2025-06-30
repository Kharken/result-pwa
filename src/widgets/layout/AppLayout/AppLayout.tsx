import { Outlet } from 'react-router-dom';

import { Footer } from '@layout/Footer/Footer';
import { Header } from '@layout/Header/Header';

import { AuthStatus } from '@features/auth';
import { Box } from '@mantine/core';

export const AppLayout = () => {
  return (
    <Box
      style={{
        minHeight: '100%',
        maxWidth: '1280px',
        marginInline: 'auto',
        paddingInline: '1rem',
      }}
    >
      <AuthStatus />
      <Header />
      <Box
        component="main"
        style={{ flex: '1 0 auto' }}
      >
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
};
