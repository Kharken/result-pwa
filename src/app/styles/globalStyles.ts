import { CSSObject } from '@mantine/styles';

export const globalStyles: Record<string, CSSObject> = {
  '*, *::before, *::after': {
    boxSizing: 'border-box',
  },
  html: {
    height: '100%',
  },
  body: {
    margin: 0,
    padding: 0,
    height: '100%',
    width: '100%',
  },
  '#root': {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  a: {
    textDecoration: 'none',
  },
  ul: {
    listStyleType: 'none',
  },
};
