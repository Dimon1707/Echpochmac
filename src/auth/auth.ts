import NextAuth from "next-auth";
import { ZodError } from "zod";
import bcryptjs from "bcryptjs";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "@/schema/zod";
import { getUserFromDb } from "@/utils/user";
import prisma from "@/utils/prisma";
import { PrismaAdapter } from "@auth/prisma-adapter";

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            authorize: async (credentials) => {
                try {
                    if (!credentials?.email || !credentials?.password) {
                        return null;
                    }

                    const { email, password } = await signInSchema.parseAsync(credentials);

                    const user = await getUserFromDb(email);

                    if (!user || !user.password) {
                        return null;
                    }

                    const isPasswordValid = await bcryptjs.compare(password, user.password);

                    if (!isPasswordValid) {
                        return null;
                    }

                    return { id: user.id, email: user.email };

                } catch (error) {
                    if (error instanceof ZodError) {
                        return null;
                    }
                    return null;
                }
            }
        })
    ],
    // callbacks: {
    //     async signIn({ user, account, profile, email, credentials }) {
    //         return true;
    //     }
    // },
    pages: {
        error: '/auth/error',
    }
});
