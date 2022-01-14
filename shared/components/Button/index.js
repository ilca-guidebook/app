import React from 'react';
import { ActivityIndicator } from 'react-native';

import Touchable from '../Touchable';

import { StyledButton, ButtonText, SpinnerWrapper } from './styles';

const Button = (props) => {
    const { text, onPress, isLoading, isDark } = props;

    return (
        <Touchable onPress={() => {
            if (!isLoading) {
                onPress();
            }
        }}>
            <StyledButton isDark={isDark}>
                <ButtonText>{text}</ButtonText>
                {isLoading && (
                    <SpinnerWrapper>
                        <ActivityIndicator />
                    </SpinnerWrapper>
                )}
            </StyledButton>
        </Touchable>
    );
};

export default Button;
