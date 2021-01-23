import React, { useRef, useState, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import GradesTable from './GradesTable';
import { Container, Title, styles } from './styles';

const CragItem = (props) => {
    const { name, sectors, searchValue, isLast } = props;

    const [isVisible, setVisibility] = useState(true);
    const animateRef = useRef(null);

    const gradesCount = { 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    if (sectors) {
        const routesGrades = sectors.flatMap((sector) => sector.routes.map(route => parseInt(route.grade, 10)));

        routesGrades.forEach(grade => grade ? gradesCount[grade]++ : null);
    }

    useEffect(() => {
        if (name.includes(searchValue) && !isVisible) {
            setVisibility(true);
        } else if (!name.includes(searchValue) && isVisible) {
            animateRef.current.animate({ 0: { scale: 1 }, 1: { scale: 0 } }, 300).then(() => {
                setVisibility(false);
            });
        }
    }, [searchValue]);

    useEffect(() => {
        if (isVisible) {
            animateRef.current.animate({ 0: { scale: 0 }, 1: { scale: 1 } }, 300);
        }
    }, [isVisible])

    return (
        <Animatable.View ref={animateRef}>
            {isVisible && (
                <Container isLast={isLast}>
                    <Title>{name}</Title>
                    <GradesTable gradesCount={gradesCount} />
                    {!isLast && (
                        <LinearGradient
                            colors={['transparent', 'rgba(0, 0, 0, 0.05)']}
                            style={styles.linearBorder}
                        />
                    )}
                </Container>
            )}
        </Animatable.View>
    );
};

export default CragItem;
