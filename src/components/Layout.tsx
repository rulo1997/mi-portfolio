import React from 'react';

import { Navbar } from './Navbar';

// Este componente recibirá "hijos" (children) que serán las secciones de nuestra página
interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <>
            <Navbar />
            {/* El contenido principal de la página se renderizará aquí */}
            <main>{ children }</main>
            {/* En el futuro, aquí podríamos poner un Footer */}
        </>
    );
};