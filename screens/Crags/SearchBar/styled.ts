import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 16px 70px;
  width: 100%;
`;

export const Input = styled.TextInput`
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.25);
  border: 1px solid #bdbdbd;
  width: 100%;
  padding: 8px;
`;

export const IconWrapper = styled.View`
  margin-right: 8px;
`;

export const styles = StyleSheet.create({
  safeAreaContainer: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'center',
    // paddingHorizontal: '70px',
    // paddingVertical: '16px',
    // width: '100%',
  },
});
