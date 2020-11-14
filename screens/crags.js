import React from "react";
import * as mobx from "mobx";
import { FlatList, Text, TouchableHighlight } from "react-native";
import Container from './styles';

import { useStore } from '../context';

import styled from 'styled-components/native'

const CragItemView = styled.View`
  padding: 20px;
  margin-vertical: 8px;
  max-width: 600px;
  background-color: #f9c2ff;
  `;

const CragTitle = styled.Text`
    font-size: 26px;
    font-weight:bold;
`

const LocationItem = ({ location, crags, navigation }) => (
  <>
    <Text>{location}</Text>
    <FlatList
      data={crags}
      renderItem={({ item }) => (
        <TouchableHighlight onPress={() => navigation.navigate('Crag', { crag: item })}>
          <CragItemView >
            <CragTitle>{item.name}</CragTitle>
          </CragItemView>
        </TouchableHighlight>
      )}
      keyExtractor={item => item.name}
    />
  </>
);

export default function crags({ navigation }) {
  const store = useStore();
  const { crags } = store.cragStore;
  // console.log(mobx.toJS(crags))
  return (
    <Container>
      <Text>Choose your Crag</Text>
      <FlatList
        data={crags}
        renderItem={({ item }) => (
          <LocationItem navigation={navigation} {...item} />
        )}
        keyExtractor={item => item.location}
      />
    </Container>
  )
}

