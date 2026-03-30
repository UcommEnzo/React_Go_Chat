import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import LoginPage from './login';
import "./index.scss"
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';


const SignPage: React.FC = ({}) => {

  const [isLoginModal, setIsLoginModal] = useState(true)
  const { id } = useSelector((state: RootState) => state.user)
  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const showModal = () => {
    setOpen(true);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal} disabled={!!id}>
        Вход / Регистрация
      </Button>
      <Modal
        className='SignModal'
        title={isLoginModal ? "Вход" : "Регистрация"}
        centered
        open={open}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
        footer={null}
        destroyOnHidden
      >
        <LoginPage
          setModalOpen={setOpen}
          isLoginModal={isLoginModal}
          setIsLoginModal={setIsLoginModal}
        />
      </Modal>
    </>
  );
};

export default SignPage;