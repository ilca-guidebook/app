import React, { useRef, useState, useEffect } from 'react';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { observer } from 'mobx-react';

import cragStore from '../../../../stores/cragStore';

import Icon from '../../../../shared/components/Icon';
import { ROUTE_TYPE_ICONS_MAP } from '../../../../lib/enums/routeTypes';
import GradesTable from '../../../../shared/components/GradesTable';
import { Container, Title, IconsContainer, styles } from './styles';
import { sectorGrades } from '../../../../lib/utils/sectorHelpers';
import {
    DEFAULT_ANIMATION_TIMEOUT,
    SCALE_ANIMATION_SHOW,
    SCALE_ANIMATION_HIDE,
} from '../../../../lib/utils/animationHelpers';

const CragItem = (props) => {
    const { searchValue, isLast, navigation, crag } = props;
    const { name, sectors, routesTypes = [] } = crag;

    const [isVisible, setVisibility] = useState(true);
    const animateRef = useRef(null);

    const gradesCount = sectorGrades(sectors);

    useEffect(() => {
        async function search() {
            if (name.toLowerCase().includes(searchValue.toLowerCase()) && !isVisible) {
                setVisibility(true);
            } else if (!name.toLowerCase().includes(searchValue.toLowerCase()) && isVisible) {
                await animateRef.current.animate(SCALE_ANIMATION_SHOW, DEFAULT_ANIMATION_TIMEOUT);
                setVisibility(false);
            }
        }

        search();
    }, [searchValue]);

    useEffect(() => {
        if (isVisible) {
            animateRef.current.animate(SCALE_ANIMATION_HIDE, DEFAULT_ANIMATION_TIMEOUT);
        }
    }, [isVisible]);

    const routesTypesIcons = routesTypes.map((type) => ROUTE_TYPE_ICONS_MAP[type]);

    return (
        <Animatable.View ref={animateRef}>
            {isVisible && (
                <TouchableWithoutFeedback
                    onPress={() => {
                        cragStore.setSelectedCragId(crag.id);
                        navigation.navigate('Crag');
                    }}>
                    <Container isLast={isLast}>
                        <Title>{name}</Title>
                        <GradesTable gradesCount={gradesCount} />
                        {!isLast && (
                            <LinearGradient
                                colors={['transparent', 'rgba(0, 0, 0, 0.05)']}
                                style={styles.linearBorder}
                            />
                        )}
                        {routesTypesIcons.length > 0 && (
                            <IconsContainer>
                                {routesTypesIcons.map((icon) => (
                                    <Icon
                                        key={icon}
                                        style={{ marginVertical: 2 }}
                                        name={icon}
                                        size={20}
                                        color="#315260"
                                    />
                                ))}
                            </IconsContainer>
                        )}
                    </Container>
                </TouchableWithoutFeedback>
            )}
        </Animatable.View>
    );
};

export default observer(CragItem);
