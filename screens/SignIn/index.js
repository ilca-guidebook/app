import React, { useState } from 'react';
import { observer } from 'mobx-react';

import userStore from '../../stores/userStore';
import cragStore from '../../stores/cragStore';
import { loginUser } from '../../lib/api/user';
import { setToken } from '../../lib/server';

import Input from '../../shared/styled/Input';
import Button from '../../shared/components/Button';

import LogoImage from '../../assets/images/logo/logo.png';

import { Container, Logo, FormWrapper, Title, InputWrapper } from './styles';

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
            <Logo source={LogoImage} />
            <Title>GUIDEBOOK</Title>
            <FormWrapper>
                <InputWrapper>
                    <Input keyboardType="number-pad" placeholder="ID" onChangeText={setIdNumber} />
                </InputWrapper>
                <InputWrapper>
                    <Input secureTextEntry placeholder="Your ILCA Password" onChangeText={setPassword} />
                </InputWrapper>
                <Button isLoading={isLoading} isDark text="ENTER" onPress={onSubmit} />
            </FormWrapper>
        </Container>
    );
};

export default observer(SignIn);
