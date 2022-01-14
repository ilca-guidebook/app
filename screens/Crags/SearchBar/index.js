import React from 'react';

import Icon from '../../../shared/components/Icon';
import { Container, Input, IconWrapper } from './styled';

const SearchBar = (props) => {
    const { searchValue, onSearch } = props;

    return (
        <Container>
            <IconWrapper>
                <Icon name="search" size={32} color="#315260" />
            </IconWrapper>
            <Input
                placeholder="Search"
                value={searchValue}
                onChangeText={(value) => onSearch(value)} />
        </Container>
    );
};

export default SearchBar;
