import React, { useState } from 'react';
import { TextInput, TouchableOpacity, Text } from 'react-native';
import { observer } from 'mobx-react';

import userStore from '../../stores/userStore';
import cragStore from '../../stores/cragStore';
import { loginUser } from '../../lib/api/user';
import { setToken } from '../../lib/server';

import { Container, LogoWrapper, FormWrapper, Title, InputWrapper } from './styles';

const SignIn = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [idNumber, setIdNumber] = useState('');
    const [password, setPassword] = useState('');

    const onSubmit = async () => {
        setIsLoading(true);

        try {
            const { user, token } = await loginUser({ idNumber, password });
            setToken(token);

            await cragStore.fetchCrags();
            
            userStore.setUser(user);
        } catch (e) {
            console.log('nitzanDev e', e);
            setIsLoading(false);
        }
    }

    return (
        <Container>
            <LogoWrapper />
            <FormWrapper>
                <InputWrapper>
                    <TextInput keyboardType="number-pad" placeholder="ID" onChangeText={setIdNumber} />
                </InputWrapper>
                <InputWrapper>
                    <TextInput secureTextEntry placeholder="Password" onChangeText={setPassword} />
                </InputWrapper>
                <TouchableOpacity
                    onPress={onSubmit}>
                    <Text>Submit</Text>
                </TouchableOpacity>
            </FormWrapper>
            <Title />
        </Container>
    );
};

export default observer(SignIn);
