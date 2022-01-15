import styled from 'styled-components/native';
import { StyleSheet } from 'react-native';
import ILCAText from '../../../shared/styled/Texts';

export const RouteContainer = styled.View`
    flex-direction: row;
    align-items: center;
    padding: 16px;
`;

export const RouteDescriptionCollapse = styled.View`
    padding: 0 16px;
    margin-bottom: 16px;
`;

export const RouteDescription = styled(ILCAText)`
    font-size: 16px;
    margin-bottom: ${(props) => (props.hasHeightOrBolts ? 16 : 0)}px;
`;

export const RouteDescriptionExtraData = styled.View`
    flex-direction: row;
`;

export const Height = styled(ILCAText)`
    font-size: 14px;
    color: #315260;
    margin-right: 20px;
`;

export const BoltsCounter = styled(ILCAText)`
    font-size: 14px;
    color: #315260;
`;

export const RouteName = styled(ILCAText)`
    font-size: 16px;
    color: #132b3e;
    flex: 1;
`;

export const Grade = styled(ILCAText)`
    font-size: 16px;
    color: #315260;
    width: 60px;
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

export const styles = StyleSheet.create({
    linearBorder: {
        height: 6,
        width: '100%',
    },
    animatedBackground: (isSelected, isLast) => ({
        backgroundColor: isSelected ? 'rgba(70, 134, 159, 0.1)' : 'transparent',
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    }),
});
