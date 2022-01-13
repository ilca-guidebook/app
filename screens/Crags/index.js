import React, { useState } from 'react';
import { FlatList } from 'react-native';
import { observer } from 'mobx-react';

import globalStore from '../../stores/globalStore';
import cragStore from '../../stores/cragStore';
import SearchBar from './SearchBar';
import LocationSection from './LocationSection';
import { ScreenTitleWrapper, ScreenTitle } from '../../shared/styled/ScreenTitle';
import NewVersionBanner from './NewVersionBanner';

import { Container } from '../styles/styles';

const Crags = (props) => {
    const { navigation } = props;
    const { crags } = cragStore;

    const [searchValue, setSearchValue] = useState('');

    return (
        <Container>
            {(globalStore.hasUpdateAvailable) && (
                <NewVersionBanner />
            )}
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
