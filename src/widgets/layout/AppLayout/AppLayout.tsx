import { Outlet } from 'react-router-dom';

import { Footer } from '@layout/Footer/Footer';
import { Header } from '@layout/Header/Header';

import { AuthStatus } from '@features/auth';
import { Box, Flex } from '@mantine/core';

export const AppLayout = () => {
  return (
    <Flex
      direction="column"
      style={{
        minHeight: '100vh',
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
    </Flex>
  );
};
