import styled from 'styled-components/native';

export const Container = styled.SafeAreaView`
    background-color: #f2f2f2;
    flex: 1;
`;

export const ButtonsContainer = styled.View`
    position: absolute;
    top: 80px;
    height: 40px;
    z-index: 2;
    flex-direction: row;
    width: 100%;
    justify-content: space-between;
    padding: 0 16px;
`;

export const PrevButton = styled.Text`
    font-size: 34px;
    line-height: 40px;
    color: #f2f2f2;
`;

export const NextButton = styled.Text`
    font-size: 34px;
    line-height: 40px;
    color: #f2f2f2;
`;
