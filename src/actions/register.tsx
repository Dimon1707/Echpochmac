"use server"

import {IFormData} from "@/types/form-data";
import prisma from "@/utils/prisma";
import {saltAndHashPassword} from "@/utils/password";

export async function registerUser(formData: IFormData) {
    const {email, password, confirmPassword} = formData;

    if (password.length < 6) {
        return {error: "Пароль должен быть не менее 6 символов"};
    }

    if (password !== confirmPassword) {
        return {error: "Пароли не совпадают"};
    }

    try {
        const existingUser = await prisma.user.findUnique({where: {email: email}});

        if (existingUser) {
            return { error: "Пользователь с таким email уже существует" }
        }

        const pwHash= await saltAndHashPassword(password);

        const user = await prisma.user.create({
            data: {
                email: email,
                password: pwHash
            }
        });

        return user
    } catch (error) {
        console.error("Ошибка регистрации", error);
        return { error: "ошибка при регистрации" };
    }


}