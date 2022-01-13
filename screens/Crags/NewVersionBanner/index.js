import React from 'react';

import Touchable from '../../../shared/components/Touchable';
import ILCAText from '../../../shared/styled/Texts';

import { Container } from './styles';

const NewVersionBanner = () => {
    return (
        <Touchable onPress={() => null}>
            <Container>
                <ILCAText fontSize={20} style={{ color: '#FFFFFF' }}>New version available in store!</ILCAText>
            </Container>
        </Touchable>
    )
};

export default NewVersionBanner;
