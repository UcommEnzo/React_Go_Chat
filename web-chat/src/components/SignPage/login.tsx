import React, { useEffect, useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Flex, Form, Input } from 'antd';
import type { LoginPageType } from '../../types/types';
import { useSelector } from 'react-redux';
import { useAppDispatch, type RootState } from '../../store';
import { actionSignIn, actionSignUp } from '../../store/actions';

const LoginPage: React.FC<LoginPageType> = ({
  isLoginModal,
  setIsLoginModal,
  setModalOpen,
}) => {

  const [isRemembered, setIsRemembered] = useState(true)
  const [form] = Form.useForm()
  const { id, name, token, signInError, signUpError } = useSelector((state: RootState) => state.user)
  const dispatch = useAppDispatch()

  const switchModal = () => {
    setIsLoginModal(!isLoginModal)
  }

  useEffect(() => {
    signInError.message && form.setFields([{name: "password", errors: [signInError.message || ""]}])
    signUpError.message && form.setFields([{name: "password", errors: [signUpError.message || ""]}])
  }, [signInError, signUpError])

  useEffect(() => {
    console.log("token", token)
    switch (isLoginModal) {
      case true:
        id && !signInError.message && setModalOpen(false)
        break;
      default:
        id && !signUpError.message && setModalOpen(false)
        break;
    }
  },[id, name])

  const handleRemember = () => {
    setIsRemembered(!isRemembered)
  }
  
  const onFinish = async(values: any) => {
    const payload = {
      name: values.username, 
      password: values.password
    }

    switch (isLoginModal) {
      case true:
        dispatch(actionSignIn(payload))
        break;
      default:
        dispatch(actionSignUp(payload))
        break;
    }
  };

  return (
    <Form
      className='SignForm'
      form={form}
      name="login"
      initialValues={{ remember: isRemembered }}
      onFinish={onFinish}
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: 'Введите имя!' }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Имя" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Введите пароль!' }]}
      >
        <Input prefix={<LockOutlined />} type="password" placeholder="Пароль" />
      </Form.Item>
      <Form.Item>
        { isLoginModal &&
          <Flex justify="space-between" align="center">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox onChange={handleRemember}>Remember me</Checkbox>
            </Form.Item>
            {/* <a href="">Forgot password</a> */}
          </Flex>
        }
      </Form.Item>

      <Form.Item>
        <Button block type="primary" htmlType="submit">
          {isLoginModal ? "Войти" : "Регистрация"}
        </Button>
        или <a onClick={switchModal}>{isLoginModal ? "Зарегистрироваться!" : "Уже есть аккаунт"}</a>
      </Form.Item>
    </Form>
  );
};

export default LoginPage;