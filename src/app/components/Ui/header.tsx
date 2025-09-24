"use client";

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Button} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {siteConfig} from "@/app/config/site.config";
import {layoutConfig} from "@/app/config/layout.config";
import RegistrationModal from "@/app/components/Ui/modals/registration.modal";
import LoginModal from "@/app/components/Ui/modals/login.modal";
import {useState} from "react";
import {auth} from "@/auth/auth";
import {signOutFunc} from "@/actions/sign-out";

export const Logo = () => {
    return (
        <Image src="/Echpochmak.png"
               alt="Echpochmak"
               width={26}
               height={26}
               priority
        />

    );
};

export default function Header() {

    const pathname = usePathname();

    const[isRegistrationOpen, setIsRegistrationOpen] = useState(false);
    const[isLoginOpen, setIsLoginOpen] = useState(false);

    const handleSignOut = async () => {
        await signOutFunc();
    };

    const getNavItems = () => {
        return (siteConfig.navItems.map((item) => {
            const isActive = pathname === item.href
            return (
                <NavbarItem key={item.href}>
                    <Link
                        color="foreground"
                        href={item.href}
                        className={`px-5 py-1 
                                    ${isActive ? "text-blue-500" : "text-foreground"}
                                    hover:text-blue-300 hover:border
                                    hover:border-blue-300 hover:rounded-md
                                    transition-colors
                                    transition-border
                                    duration-200`}
                    >
                        {item.label}
                    </Link>
                </NavbarItem>
            );
        }));
    }
    return (
        <Navbar className="nav-bar fixed "
        style={{ height: `${layoutConfig.headerHeight}` }}>
            <NavbarBrand>
                <Link href="/" className="flex gap-3">
                    <Logo/>
                    <p className="font-bold text-inherit">Echpochmak</p>
                </Link>
            </NavbarBrand>
            <NavbarContent className="hidden sm:flex gap-8" justify="center">
                {getNavItems()}
            </NavbarContent>
            <NavbarContent justify="end">
                <NavbarItem className="hidden lg:flex">
                    <Button as={Link}
                            color="secondary"
                            href="#"
                            variant="flat"
                            onPress={handleSignOut}
                    >
                        Выход
                    </Button>
                </NavbarItem>
                <NavbarItem className="hidden lg:flex">
                    <Button as={Link}
                            color="secondary"
                            href="#"
                            variant="flat"
                            onPress={() => setIsLoginOpen(true)}
                    >
                        Вход
                    </Button>
                </NavbarItem>
                <NavbarItem>
                    <Button as={Link}
                            color="primary"
                            href="#"
                            variant="flat"
                            onPress={() => setIsRegistrationOpen(true)}
                    >
                        Регистрация
                    </Button>
                </NavbarItem>
            </NavbarContent>

            <RegistrationModal
                isOpen={isRegistrationOpen}
                onClose={() => setIsRegistrationOpen(false)}
            />
            <LoginModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
            />

        </Navbar>
    );
}
