import React from 'react';

import { Button } from 'primereact/button';

export const Footer: React.FC = () => {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-surface-card px-4 py-6 md:px-6 lg:px-8 border-top-1 surface-border">
            <div className="flex flex-column md:flex-row md:justify-content-between align-items-center">

                {/* Sección Izquierda: Copyright */}
                <p className="m-0 text-center md:text-left">
                    © {currentYear} Matias Nahuel Vallejos. Todos los derechos reservados.
                </p>

                {/* Sección Derecha: Enlaces a Redes Sociales */}
                <div className="mt-4 md:mt-0">
                    <Button 
                        icon="pi pi-github" 
                        className="p-button-rounded p-button-text" 
                        aria-label="GitHub"
                        onClick={ () => window.open('https://github.com/rulo1997', '_blank') } 
                    />
                    <Button 
                        icon="pi pi-linkedin" 
                        className="p-button-rounded p-button-text ml-2" 
                        aria-label="LinkedIn"
                        onClick={ () => window.open('https://linkedin.com/in/vallejosmatias', '_blank') }
                    />
                </div>
            </div>
        </footer>
    );
};