import styled from 'styled-components/native';

const ILCAText = styled.Text`
    font-family: ${props => (props.weight === 'bold' ? 'Heebo_700Bold' : 'Heebo_400Regular')};
`;

export default ILCAText;
