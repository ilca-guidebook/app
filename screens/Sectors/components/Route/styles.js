import styled from 'styled-components/native';
import ILCAText from '../../../../shared/styled/Texts';

export const RouteContainer = styled.View`
    flex-direction: row;
    margin: 15px 0px 15px 10px;
`;

export const RouteName = styled(ILCAText)`
    font-size: 20px;
    font-weight: 600;
    color: #132b3e;
    flex: 1;
`;

export const Stars = styled(ILCAText)`
    font-size: 22px;
    color: #e1d3b6;
    width: 80px;
    line-height: 24px;
`;

export const Height = styled(ILCAText)`
    font-size: 14px;
    color: #315260;
    width: 60px;
    line-height: 30px;
`;

export const Grade = styled(ILCAText)`
    font-size: 16px;
    color: #315260;
    width: 40px;
    line-height: 30px;
`;

export const Icon = styled.View`
    width: 50px;
`;
