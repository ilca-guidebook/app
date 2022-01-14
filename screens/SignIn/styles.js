import styled from 'styled-components/native';

import ILCAText from '../../shared/styled/Texts';

export const Container = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: #315260;
`;

export const Logo = styled.Image`
    margin-bottom: 8px;
`;

export const Title = styled(ILCAText)`
    margin-bottom: 20px;
    font-size: 48px;
    color: #F2F2F2;
`;

export const FormWrapper = styled.View`
    width: 200px;
`;

export const InputWrapper = styled.View`
    margin-bottom: 16px;
`;
