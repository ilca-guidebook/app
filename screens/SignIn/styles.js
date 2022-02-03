import { Dimensions } from 'react-native';
import styled from 'styled-components/native';

import ILCAText from '../../shared/styled/Texts';

export const Container = styled.View`
    width: ${Dimensions.get('window').width}px;
    height: ${Dimensions.get('window').height}px;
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
    color: #f2f2f2;
`;

export const FormWrapper = styled.View`
    width: 200px;
`;

export const InputWrapper = styled.View`
    margin-bottom: 16px;
`;

export const DateOfBirthWrapper = styled.View`
    box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.25);
    border: 1px solid #bdbdbd;
    width: 100%;
    padding: 8px;
    background-color: #f2f2f2;
`;
