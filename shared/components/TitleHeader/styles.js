import styled from 'styled-components/native';
import ILCAText from '../../styled/Texts';

export const Container = styled.SafeAreaView`
    background-color: #4386A0;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
    z-index: 1;
`;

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
