import React, { useState } from 'react';
import { FlatList } from 'react-native';
import { observer } from 'mobx-react';
import { SafeAreaView } from 'react-native-safe-area-context';

import globalStore from '../../stores/globalStore';
import cragStore from '../../stores/cragStore';
import SearchBar from './SearchBar';
import LocationSection from './LocationSection';
import { ScreenTitleWrapper, ScreenTitle } from '../../shared/styled/ScreenTitle';
import NewVersionBanner from './NewVersionBanner';

import { styles } from './styles';

const Crags = (props) => {
  const { navigation } = props;
  const { cragsByLocation } = cragStore;

  const [searchValue, setSearchValue] = useState('');

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      {globalStore.hasUpdateAvailable && <NewVersionBanner />}
      <SearchBar searchValue={searchValue} onSearch={setSearchValue} />
      <FlatList
        data={cragsByLocation}
        renderItem={({ item }) => <LocationSection searchValue={searchValue} navigation={navigation} {...item} />}
        keyExtractor={(item) => {
          return item.location;
        }}
      />
      <ScreenTitleWrapper>
        <ScreenTitle>Choose your crag</ScreenTitle>
      </ScreenTitleWrapper>
    </SafeAreaView>
  );
};

export default observer(Crags);
