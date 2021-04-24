import React from 'react';
import { toJS } from 'mobx';
import { FlatList, View, Text } from 'react-native';

import { coverImgUri } from './assets/coverImg';
import * as styles from './styles';

import Route from '../Route';

export default function sector({ item }) {
    const sector = item;
    return (
        <styles.SectorContainer>
            <styles.SectorName style={{ fontSize: 30 }}>{sector.name}</styles.SectorName>

            <styles.CoverPhotoContainer>
                <styles.CoverImageContainerBefore />
                <styles.CoverImgContainer source={{ uri: coverImgUri }} />
            </styles.CoverPhotoContainer>

            <FlatList
                data={sector.routes}
                renderItem={({ item, index }) => <Route routeData={item} index={index + 1} />}
                keyExtractor={(item) => item.name}
            />
        </styles.SectorContainer>
    );
}
