import React from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import Icon from '../../Icon';

import { Container, Title, TitleWrapper, BackArrow, Spacer } from './styles';

const TitleHeader = (props) => {
    const { title, navigation } = props;

    return (
        <Container>
            <TitleWrapper>
                <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
                    <BackArrow>
                        <Icon name="back_arrow" color="#F2F2F2" size={20} />
                    </BackArrow>
                </TouchableWithoutFeedback>
                <Title>{title}</Title>
                <Spacer />
            </TitleWrapper>
        </Container>
    );
};

export default TitleHeader;
