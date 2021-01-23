import React, { useState } from 'react';
import { FlatList } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useStore } from '../../context';
import SearchBar from './SearchBar';
import LocationSection from './LocationSection';
import { Container } from '../styles/styles';
import { ScreenTitleWrapper, ScreenTitle } from '../../shared/styled/ScreenTitle';

const Crags = (props) => {
    const { navigation } = props;
    const store = useStore();
    const { crags } = store.cragStore;

    const [searchValue, setSearchValue] = useState('');

    return (
        <Container>
            <SearchBar
                searchValue={searchValue}
                onSearch={val => setSearchValue(val)} />
            <SafeAreaView>
                <FlatList
                    data={crags}
                    renderItem={({ item }) => (
                        <LocationSection
                            searchValue={searchValue}
                            navigation={navigation}
                            {...item} />
                    )}
                    keyExtractor={item => item.location} />
                <ScreenTitleWrapper>
                    <ScreenTitle>CHOOSE YOUR CRAG</ScreenTitle>
                </ScreenTitleWrapper>
            </SafeAreaView>
        </Container>
    );
};

export default Crags;
