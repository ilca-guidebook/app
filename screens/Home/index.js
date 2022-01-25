import { observer } from 'mobx-react';
import React from 'react';
import MapView, { Marker, Callout } from 'react-native-maps';

import ILCAText from '../../shared/styled/Texts';
import cragStore from '../../stores/cragStore';

import { styles } from './styles';

const Home = ({ navigation }) => {
    const crags = cragStore.crags.filter(({ location }) => location);

    const onCalloutPress = (cragId) => {
        cragStore.setSelectedCragId(cragId);
        navigation.navigate('Crag');
    };

    return (
        <MapView style={styles.map}>
            {Object.values(crags).map((crag, index) => {
                const { location, name } = crag;
                const { lat, lon } = location;

                return (
                    <Marker key={`marker-${index}`} coordinate={{ latitude: lat, longitude: lon }}>
                        <Callout onPress={() => onCalloutPress(crag.id)}>
                            <ILCAText fontSize={20}>{name}</ILCAText>
                        </Callout>
                    </Marker>
                );
            })}
        </MapView>
    );
};

export default observer(Home);
