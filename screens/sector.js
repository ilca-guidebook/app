import React from "react";
import { FlatList } from "react-native";
import * as mobx from "mobx";

import Container from './styles';

import styled from 'styled-components/native'

const Title = styled.Text`
  font-size: 26px;
  font-weight:bold;
`;

const RouteRowName = styled.Text`
    font-size: 16px;
    font-weight:bold;
`


export default function crag({ navigation, route }) {
    const { sector } = route.params;
    return (
        <Container>
            <Title>{sector.name}</Title>
            <FlatList
                data={sector.routes}
                renderItem={({ item }) => (
                    <>
                        <RouteRowName>{item.name}</RouteRowName>
                    </>
                )}
                keyExtractor={item => item.name}
            />
        </Container>
    )
}

