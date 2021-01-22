import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';

import GradesTable from './GradesTable';
import { Container, Title, styles } from './styles';

const CragItem = (props) => {
    const { name, sectors, isLast } = props;

    const gradesCount = { 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    if (sectors) {
        const routesGrades = sectors.flatMap((sector) => sector.routes.map(route => parseInt(route.grade, 10)));

        routesGrades.forEach(grade => grade ? gradesCount[grade]++ : null);
    }

    return (
        <Container isLast={isLast}>
            <Title>{name}</Title>
            <GradesTable gradesCount={gradesCount} />
            {!isLast && (
                <LinearGradient
                    colors={['transparent', 'rgba(0, 0, 0, 0.25)']}
                    style={styles.linearBorder}
                />
            )}
        </Container>
    );
};

export default CragItem;
