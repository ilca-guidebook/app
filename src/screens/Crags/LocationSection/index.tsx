import React from 'react';
import { FlatList } from 'react-native';

import CragItem from './CragItem';
import { LocationTitle } from './styles';
import { EArea, ICrag } from '@/stores/cragStore';

interface IProps {
  location: EArea;
  crags: ICrag[];
  navigation: any;
  searchValue: string;
}

const LocationSection = (props: IProps) => {
  const { location, crags, navigation, searchValue } = props;

  const filteredCrags = crags.filter(({ name }) => name.toLowerCase().includes(searchValue.toLowerCase()));

  if (!filteredCrags?.length) {
    return null;
  }

  return (
    <>
      <LocationTitle>{location}</LocationTitle>
      <FlatList
        data={filteredCrags}
        renderItem={({ item, index }) => (
          <CragItem crag={item} navigation={navigation} searchValue={searchValue} isLast={index === crags.length - 1} />
        )}
        keyExtractor={(item) => item.id}
      />
    </>
  );
};

export default LocationSection;
