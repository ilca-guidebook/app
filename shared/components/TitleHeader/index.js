import React from 'react';
import { TouchableWithoutFeedback } from 'react-native';

import { Container, Title, TitleWrapper, BackArrow } from './styles';

const TitleHeader = (props) => {
    const { title, navigation } = props;

    return (
        <Container>
            <TitleWrapper>
                <Title>{title}</Title>
                <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
                    <BackArrow />
                </TouchableWithoutFeedback>
            </TitleWrapper>
        </Container>
    );
};

export default TitleHeader;
