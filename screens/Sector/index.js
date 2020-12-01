import React from "react";
import { FlatList } from "react-native";

import { Container } from '../styles/styles';
import { Title, RowName } from './styles';

export default function sector({ navigation, route }) {
    const { sector } = route.params;
    return (
        <Container>
            <Title>{sector.name}</Title>
            <FlatList
                data={sector.routes}
                renderItem={({ item }) => (
                    <RowName>{item.name}</RowName>
                )}
                keyExtractor={item => item.name}
            />
        </Container>
    )
}

