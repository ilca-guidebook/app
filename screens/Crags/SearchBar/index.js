import React from 'react';

import { Container, Input } from './styled';

const SearchBar = (props) => {
    const { searchValue, onSearch } = props;

    return (
        <Container>
            <Input
                placeholder="Search"
                value={searchValue}
                onChangeText={value => onSearch(value)} />
        </Container>
    );
};

export default SearchBar;
