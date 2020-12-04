import React from "react";
import { FlatList, Text, TouchableHighlight } from "react-native";

import { RowView } from './styles';

export default function sectors({ navigation, sectors }) {
    return (
        <FlatList
            data={sectors}
            renderItem={({ item }) => (
                <TouchableHighlight onPress={() => navigation.navigate('Sector', { sector: item })}>
                    <RowView >
                        <Text>{item.name}</Text>
                    </RowView>
                </TouchableHighlight>
            )}
            keyExtractor={item => item.name}
        />
    )
}