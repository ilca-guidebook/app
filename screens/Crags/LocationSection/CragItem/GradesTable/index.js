import React from 'react';

import AnimatedIndicator from '../../../../../shared/components/AnimatedIndicator';
import { Container, GradeContainer, GradeCount, GradeIndicator } from './styles';

const MAX_INDICATOR_HEIGHT = 48;
const COLUMN_COLORS = {
    4: '#656954',
    5: '#B6C4B3',
    6: '#E1D3B6',
    7: '#D66D50',
    8: '#B2581A',
    9: '#6E3730',
};
const GradesTable = (props) => {
    const { gradesCount } = props;

    const maxGradeCount = Math.max(...Object.values(gradesCount));

    return (
        <Container>
            {Object.entries(gradesCount).map(([key, value], index) => {
                const indicatorHeight = value / maxGradeCount * MAX_INDICATOR_HEIGHT;

                return (
                    <GradeContainer key={`${key}-${value}`}>
                        <GradeCount>{value}</GradeCount>
                        <AnimatedIndicator
                            delay={150 * index}
                            height={indicatorHeight}>
                            <GradeIndicator
                                color={COLUMN_COLORS[key]} />
                        </AnimatedIndicator>
                    </GradeContainer>
                )
            })}
        </Container>
    );
};

export default GradesTable;
