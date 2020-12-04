import React from "react";
import { FlatList } from "react-native";
import Sectors from "./sectors";

import { Container } from '../styles/styles';
import { Title, SubTitle } from './styles';


export default function crag({ navigation, route }) {
  const { crag } = route.params;
  return (
    <Container>
      <Title>{crag.name}</Title>
      <FlatList
        data={crag.subCrags}
        renderItem={({ item }) => (
          <>
            <SubTitle>{item.name}</SubTitle>
            <Sectors navigation={navigation} sectors={item.sectors} />
          </>
        )}
        keyExtractor={item => item.name}
      />
      {crag.sectors && <Sectors navigation={navigation} sectors={crag.sectors} />}
    </Container>
  )
}

