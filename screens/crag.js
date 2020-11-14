import React from "react";
import * as mobx from "mobx";
import { FlatList, Text, TouchableHighlight } from "react-native";

import Container from './styles';

import styled from 'styled-components/native'

const CragTitle = styled.Text`
  font-size: 26px;
  font-weight:bold;
`;

const SubCragTitle = styled.Text`
    font-size: 16px;
    font-weight:bold;
`

const SectorRowView = styled.View`
  padding: 20px;
  margin-vertical: 8px;
  max-width: 600px;
  background-color: #f9c2ff;
  `;


const Sectors = ({ navigation, sectors }) => {
  return <>
    <FlatList
      data={sectors}
      renderItem={({ item }) => (
        <TouchableHighlight onPress={() => navigation.navigate('Sector', { sector: item })}>
          <SectorRowView >
            <Text>{item.name}</Text>
          </SectorRowView>
        </TouchableHighlight>
      )}
      keyExtractor={item => item.name}
    />
  </>
}
export default function crag({ navigation, route }) {
  const { crag } = route.params;
  return (
    <Container>
      <CragTitle>{crag.name}</CragTitle>
      <FlatList
        data={crag.subCrags}
        renderItem={({ item }) => (
          <>
            <SubCragTitle>{item.name}</SubCragTitle>
            <Sectors navigation={navigation} sectors={item.sectors} />
          </>
        )}
        keyExtractor={item => item.name}
      />
      {crag.sectors && <Sectors navigation={navigation} sectors={crag.sectors} />}
    </Container>
  )
}

