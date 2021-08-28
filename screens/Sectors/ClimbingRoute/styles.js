import styled from 'styled-components/native';
import { StyleSheet } from 'react-native';
import ILCAText from '../../../shared/styled/Texts';

export const RouteContainer = styled.View`
    flex-direction: row;
    align-items: center;
    padding: 16px;
`;

export const RouteDescription = styled(ILCAText)`
    font-size: 16px;
    padding: 0 16px;
    margin-bottom: 16px;
`;

export const RouteName = styled(ILCAText)`
    font-size: 16px;
    color: #132b3e;
    flex: 1;
`;

export const StarsContainer = styled.View`
    flex-direction: row;
    align-items: center;
`;

export const Stars = styled.View`
    flex-direction: row;
    color: #e1d3b6;
    width: 80px;
    margin-left: 10px;
`;

export const Height = styled(ILCAText)`
    font-size: 14px;
    color: #315260;
    width: 60px;
`;

export const Grade = styled(ILCAText)`
    font-size: 16px;
    color: #315260;
    width: 40px;
`;

export const BoltsContainer = styled.View`
    width: 50px;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    margin-left: 24px;
`;

export const BoltsCounter = styled(ILCAText)`
    font-size: 14px;
    color: #315260;
`;

export const styles = StyleSheet.create({
    linearBorder: {
        height: 6,
        width: '100%',
    },
});
