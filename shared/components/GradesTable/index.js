import React from 'react';

import AnimatedIndicator from '../AnimatedIndicator';
import { Container, GradeContainer, GradeCount, GradeIndicator, GradeCategory } from './styles';
import { maxGradeCount, gradeColor } from '../../../lib/utils/sectorHelpers';

const MAX_INDICATOR_HEIGHT = 48;

const GradesTable = (props) => {
    const { gradesCount, gradeIndicatorsToShow = {}, style, wide = false } = props;
    const highestGradeCount = maxGradeCount(gradesCount);

    console.log('nitzanDev gradesCount', gradesCount);

    const width = wide ? 320 : 160;
    return (
        <Container style={{ width, ...style }}>
            {Object.entries(gradesCount).map(([grade, value], index) => {
                const indicatorHeight = (value / highestGradeCount) * MAX_INDICATOR_HEIGHT;

                return (
                    <GradeContainer key={`${grade}-${value}`}>
                        <GradeCount>{value}</GradeCount>
                        <AnimatedIndicator delay={150 * index} height={indicatorHeight + 1}>
                            <GradeIndicator color={gradeColor(grade)} />
                            {gradeIndicatorsToShow[grade] && <GradeCategory>{grade}</GradeCategory>}
                        </AnimatedIndicator>
                    </GradeContainer>
                );
            })}
        </Container>
    );
};

export default GradesTable;
