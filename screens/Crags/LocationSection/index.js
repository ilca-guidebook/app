import React from 'react';
import { FlatList, TouchableWithoutFeedback } from 'react-native';

import CragItem from './CragItem';
import { LocationTitle } from './styles';

const LocationSection = (props) => {
    const { location, crags, navigation, searchValue } = props;

    const filteredCrags = crags.filter(crag => crag.name.includes(searchValue));

    if (!filteredCrags.length) {
        return null;
    }

    return (
        <>
            <LocationTitle>{location}</LocationTitle>
            <FlatList
                data={filteredCrags}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableWithoutFeedback
                            onPress={() => navigation.navigate('Crag', { crag: item })}>
                            <CragItem
                                {...item}
                                isLast={index === filteredCrags.length - 1} />
                        </TouchableWithoutFeedback>
                    );
                }}
                keyExtractor={item => item.name} />
        </>
    );
};

export default LocationSection;
