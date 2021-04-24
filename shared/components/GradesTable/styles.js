import styled from 'styled-components/native';
import ILCAText from '../../styled/Texts';

export const Container = styled.View`
    width: 160px;
    height: 60px;
    border-bottom-width: 1px;
    border-bottom-color: #e0e0e0;
    padding: 0 8px;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
`;

export const GradeContainer = styled.View`
    width: 18px;
    justify-content: center;
`;

export const GradeCount = styled(ILCAText)`
    color: #828282;
    font-size: 12px;
    line-height: 18px;
    text-align: center;
`;
export const GradeCategory = styled(ILCAText)`
    position: absolute;
    bottom: -20px;
    left: 4px;
    color: #828282;
    font-size: 12px;
    line-height: 16px;
    text-align: center;
    color: #132b3e;
`;

export const GradeIndicator = styled.View`
    height: 100%;
    background-color: ${(props) => props.color};
`;
