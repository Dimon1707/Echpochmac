"use client"

import CustomModal from "@/app/components/common/modal";
import RegistrationForm from "@/app/forms/registration.form";

interface IProps {
    isOpen: boolean;
    onClose: () => void;
}

const RegistrationModal = ({isOpen, onClose}: IProps) => {
    return (
        <CustomModal isOpen={isOpen} onClose={onClose} title="Создать акаунт">
            <RegistrationForm onClose={onClose}></RegistrationForm>
        </CustomModal>
    );
};

export default RegistrationModal;