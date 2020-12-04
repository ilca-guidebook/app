import React from "react";
import { FlatList, Text, TouchableHighlight } from "react-native";
import { useStore } from '../../context';

import { Container } from '../styles/styles';
import { ItemView, Title } from './styles';



const LocationItem = ({ location, crags, navigation }) => (
  <>
    <Text>{location}</Text>
    <FlatList
      data={crags}
      renderItem={({ item }) => (
        <TouchableHighlight onPress={() => navigation.navigate('Crag', { crag: item })}>
          <ItemView >
            <Title>{item.name}</Title>
          </ItemView>
        </TouchableHighlight>
      )}
      keyExtractor={item => item.name}
    />
  </>
);

export default function crags({ navigation }) {
  const store = useStore();
  const { crags } = store.cragStore;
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

