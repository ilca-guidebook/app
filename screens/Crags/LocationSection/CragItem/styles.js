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


export const styles = StyleSheet.create({
    linearBorder: {
        height: 4,
        width: '100%',
        marginTop: 8,
    },
}); 
