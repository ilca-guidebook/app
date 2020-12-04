import React from "react";
import { Button, Text } from "react-native";
import { Container } from '../styles/styles';


export default function home({ navigation }) {
  return (
    <Container>
      <Text>Welcome to the online climbing guide !</Text>
      <Button
        title="Go to Crags"
        onPress={() => navigation.navigate('Crags')}
      />
    </Container>
  )
}
