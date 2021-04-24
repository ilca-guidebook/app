import styled from 'styled-components/native';
import ILCAText from '../../styled/Texts';

export const Container = styled.SafeAreaView`
    background-color: #315260;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
    z-index: 1;
`;

export const TitleWrapper = styled.View`
    background-color: #4386a0;
`;

export const Title = styled(ILCAText)`
    font-size: 24px;
    line-height: 30px;
    text-align: center;
    color: #f2f2f2;
`;

export const BackArrow = styled.View`
    position: absolute;
    left: 18px;
    top: 3px;
    background-color: blue;
    width: 24px;
    height: 24px;
`;
