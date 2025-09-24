import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";

import {Providers} from "@/app/providers/provider";
import Header from "@/app/components/Ui/header";
import MyCard from "@/app/components/Ui/Card";
import React from "react";
import {siteConfig} from "@/app/config/site.config";
import {layoutConfig} from "@/app/config/layout.config";
import {SessionProvider} from "next-auth/react";
import {auth} from "@/auth/auth";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: siteConfig.title,
    description: siteConfig.description,
};

export default async function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await auth()
    return (
        <html lang="en" className='dark'>
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <Providers>
            <SessionProvider session={session}>
                <Header/>
                <div className="penis flex flex-col w-full h-max"></div>
                <main className="flex flex-col w-full justify-start items-center"
                      style={{height: `calc(100vh - ${layoutConfig.footerHeight} - ${layoutConfig.headerHeight})`}}>
                    {children}
                </main>
                <footer className="flex flex-col justify-center items-center "
                        style={{height: `${layoutConfig.footerHeight}`}}>
                    <p>{siteConfig.description}</p>
                </footer>
            </SessionProvider>
        </Providers>
        </body>
        </html>
    );
}
