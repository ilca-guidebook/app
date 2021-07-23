import styled from 'styled-components/native';

export const Container = styled.SafeAreaView`
    background-color: #f2f2f2;
    flex: 1;
`;

export const CarouselContainer = styled.View`
    flex: 1;
`;

export const ButtonsContainer = styled.View`
    position: absolute;
    top: 60px;
    z-index: 2;
    flex-direction: row;
    width: 100%;
    justify-content: space-between;
    padding: 0 16px;
`;
