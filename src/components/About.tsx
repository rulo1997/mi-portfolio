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
                                Desarrollador Backend especializado en la creación de APIs de alto rendimiento con el ecosistema de NodeJS y TypeScript.
                                Mi especialidad es diseñar y construir la lógica del servidor, desde la arquitectura de microservicios hasta la optimización de consultas en bases de datos relacionales ( PostgreSQL , SQL SERVER y MySQL ). Me enfoco en escribir código limpio, escalable y seguro, implementando soluciones de autenticación robustas con JWT y Docker para la contenerización.
                            </p>
                            <Divider layout="horizontal" align="center" className="my-5" />
                            <p className="line-height-3 text-lg text-700 m-0">
                                Actualmente estoy profundizando en arquitecturas orientadas a eventos y busco unirme a un equipo donde pueda enfrentar desafíos complejos y contribuir a productos de gran impacto.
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