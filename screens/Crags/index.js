import React from "react";
import { FlatList, TouchableHighlight } from "react-native";
import { useStore } from '../../context';

import SearchBar from './SearchBar';
import LocationSection from './LocationSection';
import { Container } from '../styles/styles';

const Crags = (props) => {
  const { navigation } = props;
  const store = useStore();
  const { crags } = store.cragStore;

  return (
    <Container>
      <SearchBar />
      <FlatList
        data={crags}
        renderItem={({ item }) => (
          <LocationSection navigation={navigation} {...item} />
        )}
        keyExtractor={item => item.location}
      />
    </Container>
  )
};

export default Crags;
