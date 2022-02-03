import React, { useState } from 'react';
import { observer } from 'mobx-react';
import DateTimerPicker from '@react-native-community/datetimepicker';
import { Platform, TouchableWithoutFeedback } from 'react-native';
import moment from 'moment';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import userStore from '../../stores/userStore';
import cragStore from '../../stores/cragStore';
import { loginUser } from '../../lib/api/user';
import { setToken } from '../../lib/server';

import Input from '../../shared/styled/Input';
import Button from '../../shared/components/Button';
import Touchable from '../../shared/components/Touchable';
import ILCAText from '../../shared/styled/Texts';

import LogoImage from '../../assets/images/logo/logo.png';

import { Container, Logo, FormWrapper, Title, InputWrapper, DateOfBirthWrapper } from './styles';

const DATE_OF_BIRTH_FORMAT = 'DD/MM/yyyy';

const SignIn = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [idNumber, setIdNumber] = useState('');
    const [isDatePickerOpen, setDatePickerVisibility] = useState(false);
    const [dateOfBirth, setDateOfBirth] = useState(null);

    const onSubmit = async () => {
        setIsLoading(true);

        try {
            const { user, token } = await loginUser({ idNumber, dateOfBirth });
            setToken(token);

            await cragStore.fetchCrags();

            userStore.setUser(user);
        } catch (e) {
            setIsLoading(false);
        }
    };

    const onDateChange = (event, selectedDate) => {
        setDatePickerVisibility(Platform.OS === 'ios');
        setDateOfBirth(moment(selectedDate).format(DATE_OF_BIRTH_FORMAT));
    };

    return (
        <>
            <KeyboardAwareScrollView style={{ backgroundColor: '#315260' }}>
                <Touchable onPress={() => setDatePickerVisibility(false)}>
                    <Container>
                        <Logo source={LogoImage} />
                        <Title>GUIDEBOOK</Title>
                        <FormWrapper>
                            <InputWrapper>
                                <Input keyboardType="number-pad" placeholder="ID" onChangeText={setIdNumber} />
                            </InputWrapper>
                            <InputWrapper>
                                <Touchable onPress={() => setDatePickerVisibility(true)}>
                                    <DateOfBirthWrapper>
                                        <ILCAText color={!dateOfBirth ? '#BDBDBD' : null}>
                                            {dateOfBirth || 'DATE OF BIRTH'}
                                        </ILCAText>
                                    </DateOfBirthWrapper>
                                </Touchable>
                            </InputWrapper>
                            <Button isLoading={isLoading} isDark text="ENTER" onPress={onSubmit} />
                        </FormWrapper>
                    </Container>
                </Touchable>
            </KeyboardAwareScrollView>
            {isDatePickerOpen && (
                <DateTimerPicker
                    display="spinner"
                    value={dateOfBirth ? moment(dateOfBirth, DATE_OF_BIRTH_FORMAT).toDate() : new Date()}
                    onChange={onDateChange}
                />
            )}
        </>
    );
};

export default observer(SignIn);
