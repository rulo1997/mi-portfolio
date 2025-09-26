import React from 'react';

import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { Fade } from 'react-awesome-reveal';

export const About: React.FC = () => {

    const softSkills = [
        { icon: 'pi pi-users', skill: 'Trabajo en Equipo' },
        { icon: 'pi pi-lightbulb', skill: 'Resolución de Problemas' },
        { icon: 'pi pi-chart-line', skill: 'Aprendizaje Continuo' },
        { icon: 'pi pi-comments', skill: 'Comunicación Asertiva' },
    ];

    return (
        // Contenedor con un fondo sutil y padding
        <section className="surface-ground px-4 py-8 md:px-6 lg:px-8" id="about">
            <div className="text-center mb-5">
                <h2 className="text-900 text-4xl font-bold mb-3">Sobre Mí</h2>
                <p className="text-600 text-xl">Un poco sobre mi background y mis motivaciones.</p>
            </div>

            <Fade direction="up" triggerOnce delay={ 200 }>
                <div className="grid">
                    {/* Columna para la Card con el texto principal */}
                    <div className="col-12 lg:col-8 lg:col-offset-2">
                        <Card>
                            <p className="line-height-3 text-lg text-700 m-0">
                                ¡Hola! Soy un desarrollador backend con una profunda pasión por crear soluciones
                                tecnológicas eficientes y limpias. Mi viaje en la programación comenzó con
                                [menciona cómo empezaste, ej: la curiosidad de cómo funcionaba la web], y desde
                                entonces, me he especializado en el ecosistema de JavaScript, trabajando
                                principalmente con NodeJS y TypeScript para construir APIs robustas.
                            </p>
                            <Divider layout="horizontal" align="center" className="my-5" />
                            <p className="line-height-3 text-lg text-700 m-0">
                                Creo firmemente en el código bien estructurado, las buenas prácticas y la
                                colaboración. Disfruto enfrentando desafíos técnicos complejos y estoy siempre
                                en busca de aprender nuevas tecnologías para mejorar mis habilidades.
                            </p>
                        </Card>
                    </div>

                    {/* Sección de Soft Skills */}
                    <div className="col-12 mt-6">
                        <div className="grid text-center">
                            {
                                softSkills.map( ( item , index ) => (
                                    <div key={ index } className="col-12 md:col-6 lg:col-3 mb-4">
                                        <div className="p-3">
                                        <i className={`${ item.icon } text-primary text-5xl mb-3`}></i>
                                        <h3 className="text-900 font-semibold text-xl">{ item.skill }</h3>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </Fade>
        </section>
    );
};