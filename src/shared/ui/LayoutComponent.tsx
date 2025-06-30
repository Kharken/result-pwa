import React from 'react';

import { Link } from 'react-router-dom';

import { API_ROUTES } from '@api/apiConfig';

import { routerConfig } from '@app/router/routeConfig';

import { LayoutComponentProps } from '@app-types/types';
import { Flex, List, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';

export const LayoutComponent = ({ component }: LayoutComponentProps) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <Flex
      component={component}
      direction="column"
      bg="pink.1"
    >
      <nav>
        <Flex
          direction={isMobile ? 'column' : 'row'}
          justify="space-between"
          align={isMobile ? 'stretch' : 'center'}
          style={{
            marginInline: '1rem',
            paddingBlock: '20px',
            rowGap: isMobile ? '1rem' : undefined,
          }}
        >
          <Link to={routerConfig.index}>
            <Text
              size="lg"
              c="grape.5"
            >
              Home
            </Text>
          </Link>

          <Text
            size="lg"
            c="green.8"
            style={{ textAlign: isMobile ? 'center' : 'left' }}
          >
            Welcome to Rick & Morty Universe!
          </Text>

          <List
            listStyleType="none"
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              rowGap: isMobile ? '0.5rem' : 0,
              columnGap: isMobile ? 0 : '2rem',
            }}
          >
            {Object.entries(API_ROUTES).map((item) => (
              <List.Item key={item[0]}>
                <Link to={item[1]}>
                  <Text
                    size="lg"
                    c="grape"
                  >
                    {item[0]}
                  </Text>
                </Link>
              </List.Item>
            ))}
          </List>
        </Flex>
      </nav>
    </Flex>
  );
};
