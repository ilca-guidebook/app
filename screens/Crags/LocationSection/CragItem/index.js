import React, { useRef, useState, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import Icon from '../../../../shared/Icon';
import GradesTable from './GradesTable';
import { Container, Title, IconsContainer, IconWrapper, styles } from './styles';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';

const CragItem = (props) => {
    const { searchValue, isLast, navigation, crag } = props;
    const { name, sectors, routesTypes = [] } = crag;

    const [isVisible, setVisibility] = useState(true);
    const animateRef = useRef(null);

    const gradesCount = { 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    if (sectors) {
        const routesGrades = sectors.flatMap((sector) => sector.routes.map(route => parseInt(route.grade, 10)));

        routesGrades.forEach(grade => grade ? gradesCount[grade]++ : null);
    }

    useEffect(() => {
        async function search() {
            if (name.includes(searchValue) && !isVisible) {
                setVisibility(true);
            } else if (!name.includes(searchValue) && isVisible) {
                await animateRef.current.animate({ 0: { scale: 1 }, 1: { scale: 0 } }, 300);
                setVisibility(false);
            }
        }

        search();
    }, [searchValue]);

    useEffect(() => {
        if (isVisible) {
            animateRef.current.animate({ 0: { scale: 0 }, 1: { scale: 1 } }, 300);
        }
    }, [isVisible]);

    const routesTypesIcons = [];
    if (routesTypes.includes('Sport')) {
        routesTypesIcons.push('bolt');
    }
    if (routesTypes.includes('Trad')) {
        routesTypesIcons.push('trad');
    }
    if (routesTypes.includes('Boulder')) {
        routesTypesIcons.push('boulder');
    }

    return (
        <Animatable.View ref={animateRef}>
            {isVisible && (
                <TouchableWithoutFeedback onPress={() => navigation.navigate('Crag', { crag })}>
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
                                {
                                    routesTypesIcons.map(icon => (
                                        <IconWrapper>
                                            <Icon name={icon} size={20} color="#315260" />
                                        </IconWrapper>
                                    )
                                )}
                            </IconsContainer>
                        )}
                    </Container>
                </TouchableWithoutFeedback>
            )}
        </Animatable.View>
    );
};

export default CragItem;
