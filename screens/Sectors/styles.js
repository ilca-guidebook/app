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
    padding: 0 16px;
`;

export const ButtonsContainerRight = styled(ButtonsContainer)`
    right: 0;
`;
