import React, { useState } from 'react';
import { FlatList } from 'react-native';
import { observer } from 'mobx-react';

import cragStore from '../../stores/cragStore';
import SearchBar from './SearchBar';
import LocationSection from './LocationSection';
import { Container } from '../styles/styles';
import { ScreenTitleWrapper, ScreenTitle } from '../../shared/styled/ScreenTitle';

const Crags = (props) => {
    const { navigation } = props;
    const { crags } = cragStore;

    const [searchValue, setSearchValue] = useState('');

    return (
        <Container>
            <SearchBar searchValue={searchValue} onSearch={setSearchValue} />
            <FlatList
                data={crags}
                renderItem={({ item }) => (
                    <LocationSection searchValue={searchValue} navigation={navigation} {...item} />
                )}
                keyExtractor={(item) => {
                    return item.location;
                }}
            />
            <ScreenTitleWrapper>
                <ScreenTitle>Choose your crag</ScreenTitle>
            </ScreenTitleWrapper>
        </Container>
    );
};

export default observer(Crags);
