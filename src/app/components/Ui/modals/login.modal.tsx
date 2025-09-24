"use client"

import CustomModal from "@/app/components/common/modal";
import LoginForm from "@/app/forms/login.form";


interface IProps {
    isOpen: boolean;
    onClose: () => void;
}

const LoginModal = ({isOpen, onClose}: IProps) => {
    return (
        <CustomModal isOpen={isOpen} onClose={onClose} title="Войти">
            <LoginForm onClose={onClose}></LoginForm>
        </CustomModal>
    );
};

export default LoginModal;