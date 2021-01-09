import React from 'react';
import { FlatList, TouchableHighlight } from 'react-native';

import { LocationTitle, ItemView, CragTitle } from './styles';

const LocationSection = (props) => {
    const { location, crags, navigation } = props;

    return (
        <>
            <LocationTitle>{location}</LocationTitle>
            <FlatList
                data={crags}
                renderItem={({ item }) => {
                    return (
                        <TouchableHighlight onPress={() => navigation.navigate('Crag', { crag: item })}>
                        <ItemView>
                            <CragTitle>{item.name}</CragTitle>
                        </ItemView>
                        </TouchableHighlight>
                    );
                }}
                keyExtractor={item => item.name} />
        </>
    );
};

export default LocationSection;
