import styled from 'styled-components/native';

import ILCAText from '../../styled/Texts';

export const StyledButton = styled.View`
    width: 100%;
    background-color: ${(props) => props.isDark ? '#132B3E' : '#315260'};
    border-radius: 6px;
    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
    height: 44px;
    align-items: center;
    justify-content: center;
`;

export const ButtonText = styled(ILCAText)`
    font-family: 'montserrat_500';
    font-size: 16px;
    color: #F2F2F2;
    text-align: center;
`;

export const SpinnerWrapper = styled.View`
    position: absolute;
    right: 10px;
`;

