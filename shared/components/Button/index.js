import React from 'react';
import Touchable from '../Touchable';

import { StyledButton, ButtonText } from './styles';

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
            </StyledButton>
        </Touchable>
    );
};

export default Button;
