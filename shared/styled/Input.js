import styled from 'styled-components/native';

export default styled.TextInput`
    box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.25);
    border: 1px solid #bdbdbd;
    width: 100%;
    padding: 8px;
    background-color: #f2f2f2;
    font-family: 'Abel_400Regular';
    font-size: ${(props) => `${props.fontSize || 16}px`};
`;
