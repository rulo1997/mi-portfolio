import React from 'react';

import { Avatar } from 'primereact/avatar';

export const Navbar: React.FC = () => {

    const scrollToSection = ( id: string ) => {
        const element = document.getElementById( id );
        if( element ) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navLinks = [
        { label: 'Sobre Mí', id: 'about' },
        { label: 'Proyectos', id: 'projects' },
        { label: 'Contacto', id: 'contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full bg-surface-card shadow-2 z-5">
            <div className="px-4 md:px-6 lg:px-8 flex justify-content-between align-items-center h-4rem">
                {/* Logo o Nombre a la izquierda */}
                <div
                    className="flex align-items-center gap-3 cursor-pointer"//text-primary font-bold text-2xl cursor-pointer
                    onClick={ () => scrollToSection('hero') } // Al hacer clic, va al inicio
                >
                    {/* Cambia "MN" por tus iniciales */}
                    <Avatar label="MV" size="large" shape="circle" className="bg-primary text-white" />
                    {/* Cambia el texto por tu nombre */}
                    <span className="font-bold text-xl text-900">Matias Vallejos</span>
                </div>

                {/* Enlaces de Navegación a la derecha */}
                <ul className="list-none hidden md:flex m-0 p-0 gap-5">
                    {
                        navLinks.map( link => (
                            <li
                                key={ link.id }
                                className="text-900 font-semibold cursor-pointer hover:text-primary transition-duration-150"
                                onClick={ () => scrollToSection( link.id ) }
                            >
                                { link.label }
                            </li>
                        ))
                    }
                </ul>

                {/* Opcional: Botón de Menú para móviles (lo implementaremos después si quieres) */}
                <i className="pi pi-bars text-2xl cursor-pointer md:hidden"></i>
            </div>
        </nav>
    );
};