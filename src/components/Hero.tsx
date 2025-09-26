import React from 'react';

import { Button } from 'primereact/button';
import { Fade } from 'react-awesome-reveal';

import foto from '../assets/foto_perfil.jpg';
import { Avatar } from 'primereact/avatar';

export const Hero: React.FC = () => {
    return (
        // Contenedor principal con padding vertical (py-8) y horizontal (px-4)
        <section className="surface-section px-4 py-8 md:px-6 lg:px-8" id="hero">
            <Fade direction='up' triggerOnce>
                <div className="grid">
                    {/* Columna de Texto (ocupa 7 de 12 columnas en desktop) */}
                    <div className="col-12 md:col-7 flex flex-column justify-content-center text-center md:text-left">
                        <h1 className="text-6xl font-bold text-900 mb-3">Matias Nahuel Vallejos</h1>
                        <p className="text-3xl text-primary font-bold mb-4">Backend Developer</p>
                        <p className="mt-0 mb-5 text-700 line-height-3 text-xl">
                            Especializado en la construcción de APIs RESTful robustas y escalables.
                            Apasionado por la arquitectura de software y las bases de datos.
                        </p>

                        <div className="flex align-items-center justify-content-center md:justify-content-start gap-3">
                            <Button
                                label="Contactarme"
                                icon="pi pi-envelope"
                                className="p-button-primary p-button-lg"
                                onClick={ () => window.location.href = 'mailto:vallejosmatias732@gmail.com' }
                            />
                            <Button
                                label="Mi GitHub"
                                icon="pi pi-github"
                                className="p-button-secondary p-button-lg"
                                onClick={ () => window.open('https://github.com/rulo1997', '_blank') }
                            />
                        </div>
                    </div>

                    <div className="col-12 md:col-5 hidden md:flex align-items-center justify-content-center">
                        <Avatar
                            image={ foto }
                            className="p-overlay-badge"
                            size="xlarge"
                            shape="circle"
                            pt={{
                                image: {
                                    style: {
                                        objectFit: 'cover',
                                        objectPosition: '0px -90px'
                                    }
                                }
                            }}
                            style={{ width: '300px', height: '300px', border: '4px solid var(--primary-color)' }}
                        >
                        </Avatar>
                    </div>
                </div>
            </Fade>
        </section>
    );
};