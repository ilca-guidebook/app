import React, { useRef } from 'react';
import * as Animatable from 'react-native-animatable';

import Icon from '../../../shared/components/Icon';
import GradesTable from '../../../shared/components/GradesTable';

import { Container } from './styles';

const GRADE_INDICATORS_TO_SHOW = {
    4: true,
    '5a': true,
    '6a': true,
    '7a': true,
    '8a': true,
    '9a': true,
};

const RoutesChart = (props) => {
    const { gradesCount, icon } = props;
    const animateRef = useRef(null);

    if (Object.values(gradesCount).reduce((acc, val) => acc + val) === 0) {
        return null;
    }

    return (
        <Animatable.View ref={animateRef}>
            <Container>
                <Icon style={{ marginTop: 18 }} name={icon} size={30} color="#315260" />
                <GradesTable
                    gradesCount={gradesCount}
                    gradeIndicatorsToShow={GRADE_INDICATORS_TO_SHOW}
                    wide
                    style={{ flex: 1 }}
                />
            </Container>
        </Animatable.View>
    );
};

export default RoutesChart;
