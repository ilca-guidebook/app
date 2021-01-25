import React from 'react';
import { FlatList } from 'react-native';

import CragItem from './CragItem';
import { LocationTitle } from './styles';

const LocationSection = (props) => {
    const { location, crags, navigation, searchValue } = props;

    return (
        <>
            <LocationTitle>{location}</LocationTitle>
            <FlatList
                data={crags}
                renderItem={({ item, index }) => {
                    return (
                        <CragItem
                            crag={item}
                            navigation={navigation}
                            searchValue={searchValue}
                            isLast={index === crags.length - 1} />
                    );
                }}
                keyExtractor={item => item.name} />
        </>
    );
};

export default LocationSection;
