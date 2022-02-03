import styled from 'styled-components/native';

const ILCAText = styled.Text`
    font-family: 'Abel_400Regular';
    font-size: ${(props) => `${props.fontSize || 16}px`};
    color: ${(props) => `${props.color || '#333333'}`};
`;

export default ILCAText;
