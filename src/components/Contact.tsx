import React from 'react';

import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Fade } from 'react-awesome-reveal';

export const Contact: React.FC = () => {

    const handleFormSubmit = ( e: React.FormEvent ) => {

        e.preventDefault();
        alert('Funcionalidad de envío en construcción. ¡Gracias por tu interés!');

    };

    return (
        <section className="surface-ground px-4 py-8 md:px-6 lg:px-8" id="contact">
            <div className="text-center mb-5">
                <h2 className="text-900 text-4xl font-bold mb-3">Contacto</h2>
                <p className="text-600 text-xl">¿Interesado en colaborar? ¡Hablemos!</p>
            </div>

            <Fade direction="up" triggerOnce delay={ 200 }>
                <div className="grid">
                    {/* Columna de Información y Enlaces Directos */}
                    <div className="col-12 md:col-4">
                        <div className="flex flex-column gap-4">
                            <div className="flex align-items-center">
                                <i className="pi pi-envelope text-primary text-3xl mr-3"></i>
                                <a href="mailto:vallejosmatias732@gmail.com" className="text-900 text-xl font-semibold no-underline">
                                    vallejosmatias732@gmail.com
                                </a>
                            </div>
                            <div className="flex align-items-center">
                                <i className="pi pi-linkedin text-primary text-3xl mr-3"></i>
                                <a href="https://linkedin.com/in/vallejosmatias" target="_blank" rel="noopener noreferrer" className="text-900 text-xl font-semibold no-underline">
                                    LinkedIn
                                </a>
                            </div>
                            <div className="flex align-items-center">
                                <i className="pi pi-github text-primary text-3xl mr-3"></i>
                                <a href="https://github.com/rulo1997" target="_blank" rel="noopener noreferrer" className="text-900 text-xl font-semibold no-underline">
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Columna del Formulario */}
                    <div className="col-12 md:col-8">
                        <form onSubmit={ handleFormSubmit } className="p-fluid" autoComplete="off">
                            <div className="field">
                                <label htmlFor="name" className="font-semibold">Nombre</label>
                                <InputText id="name" required />
                            </div>
                            <div className="field">
                                <label htmlFor="email" className="font-semibold">Email</label>
                                <InputText id="email" type="email" required />
                            </div>
                            <div className="field">
                                <label htmlFor="message" className="font-semibold">Mensaje</label>
                                <InputTextarea id="message" rows={5} required />
                            </div>
                            <Button label="Enviar Mensaje" icon="pi pi-send" type="submit" />
                        </form>
                    </div>
                </div>
            </Fade>
        </section>
    );
};