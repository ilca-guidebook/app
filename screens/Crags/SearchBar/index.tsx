import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import Icon from '../../../shared/components/Icon';
import { Container, Input, IconWrapper, styles } from './styled';

const SearchBar = (props) => {
  const { searchValue, onSearch } = props;

  return (
    <SafeAreaView edges={['top']}>
      <Container>
        <IconWrapper>
          <Icon name="search" size={32} color="#315260" />
        </IconWrapper>
        <Input placeholder="Search" value={searchValue} onChangeText={(value) => onSearch(value)} />
      </Container>
    </SafeAreaView>
  );
};

export default SearchBar;
