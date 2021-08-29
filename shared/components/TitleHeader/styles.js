import { StyleSheet } from 'react-native'
import styled from 'styled-components/native';
import ILCAText from '../../styled/Texts';

export const styles = StyleSheet.create({
    safeAreaContainer: {
        backgroundColor: '#4386A0',
        shadowOffset: { width: 4,  height: 4 },
        shadowColor: '#000000',
        shadowOpacity: 0.25,
        elevation: 6,
        zIndex: 1,
    }
});

export const TitleWrapper = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background-color: #4386a0;
    padding: 2px 18px;
`;

export const Title = styled(ILCAText)`
    font-size: 24px;
    line-height: 30px;
    text-align: center;
    color: #f2f2f2;
    flex: 1;
`;

export const BackArrow = styled.View`
    flex: 0.3;
`;

export const Spacer = styled.View`
    flex: 0.3;
    height: 1px;
`;
