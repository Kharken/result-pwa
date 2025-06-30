import { Container, Text } from '@mantine/core';

export const MainPage = () => {
  return (
    <Container
      size="lg"
      px="md"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100%',
        paddingTop: '2rem',
        paddingBottom: '4rem',
        textAlign: 'center',
      }}
    >
      <img
        src="/assets/img.png"
        alt="Rick and Morty Universe"
        style={{
          width: '100%',
          maxWidth: '400px',
          height: 'auto',
          marginBottom: '1rem',
        }}
      />
      <img
        src="/assets/img.png"
        alt=""
        style={{ width: '100%', maxWidth: 400, margin: '0 auto' }}
      />
      {[...Array(50)].map((_, i) => (
        <p key={i}>Line {i + 1}</p>
      ))}
      <Text
        size="xl"
        fw={600}
        c="grape.7"
        style={{
          marginBottom: '1rem',
        }}
      >
        Welcome to the Rick & Morty Universe!
      </Text>

      <Text
        size="md"
        c="dimmed"
      >
        Explore characters, episodes, and locations from the multiverse.
      </Text>
    </Container>
  );
};
