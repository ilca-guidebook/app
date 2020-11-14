import React from "react";
import { Button, Text } from "react-native";
import Container from './styles';

import styled from 'styled-components/native'

const CragTitle = styled.Text`
  font-size: 26px;
  font-weight:bold;
`;

const CragDescription = styled.Text`
  max-width: 600px;
`;

export default function crag({ navigation, route }) {
  const { name, description } = route.params;
  return (
    <Container>
      <CragTitle>Welcome to {name}</CragTitle>
      <CragDescription>{description}</CragDescription>
      <Button
        title="take me home"
        onPress={() => navigation.navigate('Crags')}
      />
    </Container>
  )
}

