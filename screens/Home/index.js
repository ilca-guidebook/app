import React from 'react';
import MapView, { Marker } from 'react-native-maps';

import { useStore } from '../../context';
import { styles } from './styles';

const Home = () => {
    const store = useStore();
    const crags = store.cragStore.crags.flatMap((area) => area.crags);

    return (
        <MapView style={styles.map}>
            {Object.values(crags).map((item, index) => {
                const { location, name, description } = item;
                const { lat, lng } = location;

                return (
                    <Marker
                        key={`marker-${index}`}
                        coordinate={{ latitude: lat, longitude: lng }}
                        title={name}
                        description={description}
                    />
                );
            })}
        </MapView>
    );
};

export default Home;
