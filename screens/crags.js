import React from "react";
import { FlatList, Text, TouchableHighlight} from "react-native";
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

const CragItem = ({ name, description, navigation }) => (
    <TouchableHighlight onPress={() => navigation.navigate('Crag', {name, description})}>
      <CragItemView >
            <CragTitle>{name}</CragTitle>
            <Text>{description}</Text>
      </CragItemView>
    </TouchableHighlight>
);

export default function crags({ navigation }) {
  const store = useStore();
  const { crags } = store.cragStore;
  return (
    <Container>
      <Text>Welcome to the crags ! Where are we climbing today?</Text>
      {
         <FlatList
          data={crags}
          renderItem={({ item }) => (
            <CragItem navigation={navigation} {...item} />
          )}
          keyExtractor={item => item.name}
        />
      }
    </Container>
  )
}

