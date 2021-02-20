import styled from 'styled-components/native';
import { StyleSheet } from 'react-native';
import ILCAText from '../../../../shared/styled/Texts';

export const Container = styled.View`
    position: relative;
    align-items: center;
    border-bottom-color: black;
    margin-bottom: 8px;
`;

export const Title = styled(ILCAText)`
    font-size: 20px;
    line-height: 29px;
    margin-bottom: 6px;
`;

export const IconsContainer = styled.View`
    position: absolute;
    top: 0;
    bottom: 0;
    justify-content: center;
    right: 16px;
`;

export const IconWrapper = styled.View`
    margin: 1px 0;
`;

export const styles = StyleSheet.create({
    linearBorder: {
        height: 6,
        width: '100%',
        marginTop: 8,
    },
}); 
