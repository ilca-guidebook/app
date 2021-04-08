import React from "react";

import { Button, Text } from "react-native";
import { Container } from "../styles/styles";
import { ScreenTitleWrapper, ScreenTitle } from "../../shared/styled/ScreenTitle";

import { RoutesContainer, TextContainer, IconsContainer, InfoText } from "./styles";

export default function climbingRoute({ navigation, route }) {
  const { climbingRoute } = route.params;
  console.log("climbingRoute", climbingRoute);
  return (
    <Container>
      <RoutesContainer>
        <IconsContainer></IconsContainer>
        <TextContainer>
          <Text>{climbingRoute.name}</Text>
        </TextContainer>
      </RoutesContainer>
      <ScreenTitleWrapper>
        <ScreenTitle>{climbingRoute.name}</ScreenTitle>
      </ScreenTitleWrapper>
    </Container>
  );
}
