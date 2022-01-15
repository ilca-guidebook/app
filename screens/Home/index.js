import { observer } from 'mobx-react';
import React from 'react';
import MapView, { Marker, Callout } from 'react-native-maps';

import ILCAText from '../../shared/styled/Texts';
import cragStore from '../../stores/cragStore';
import { styles } from './styles';

const Home = ({ navigation }) => {
    const crags = cragStore.crags.filter(({ location }) => location);

    const onCalloutPress = (item) => {
        navigation.navigate('Crag', { crag: item });
    };

    return (
        <MapView style={styles.map}>
            {Object.values(crags).map((item, index) => {
                const { location, name } = item;
                const { lat, lon } = location;

                return (
                    <Marker key={`marker-${index}`} coordinate={{ latitude: lat, longitude: lon }}>
                        <Callout onPress={() => onCalloutPress(item)}>
                            <ILCAText fontSize={20}>{name}</ILCAText>
                        </Callout>
                    </Marker>
                );
            })}
        </MapView>
    );
};

export default observer(Home);
