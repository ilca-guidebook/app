import React from 'react';
import { FlatList, TouchableWithoutFeedback } from 'react-native';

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
                        <TouchableWithoutFeedback
                            onPress={() => navigation.navigate('Crag', { crag: item })}>
                            <CragItem
                                {...item}
                                searchValue={searchValue}
                                isLast={index === crags.length - 1} />
                        </TouchableWithoutFeedback>
                    );
                }}
                keyExtractor={item => item.name} />
        </>
    );
};

export default LocationSection;
