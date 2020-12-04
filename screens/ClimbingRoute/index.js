import React from "react";

import { Button, Text } from "react-native";
import { Container } from '../styles/styles';


export default function climbingRoute({ navigation }) {
  return (
    <Container>
      <Text>Welcome the a single route</Text>
      <Button
        title="take me home"
        onPress={() => navigation.navigate('Crags')}
      />
    </Container>
  )
}

