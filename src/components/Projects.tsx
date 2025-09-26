import React from 'react';

import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { Fade } from 'react-awesome-reveal';

interface Project {
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
}

// AQUÍ ES DONDE AGREGARÁS TUS PROYECTOS
const myProjects: Project[] = [
    {
        title: 'API REST para E-commerce',
        description: 'Backend completo para una tienda online, con gestión de productos, usuarios y carritos de compra. El foco principal fue la seguridad y la escalabilidad.',
        technologies: ['NodeJS', 'Express', 'TypeScript', 'MySQL', 'JWT', 'Docker'],
        githubUrl: 'https://github.com/rulo1997/app-compras',
    },
];

export const Projects: React.FC = () => {

    const projectFooter = ( project: Project ) => (

        <div className="flex flex-wrap justify-content-end gap-2 mt-4">
            <Button
                label="Código"
                icon="pi pi-github"
                className="p-button-secondary p-button-outlined"
                onClick={() => window.open(project.githubUrl, '_blank')}
            />
            {
                project.liveUrl && (
                    <Button
                        label="Demo"
                        icon="pi pi-external-link"
                        onClick={ () => window.open( project.liveUrl , '_blank' ) }
                    />
                )
            }
        </div>
    );

    return (
        <section className="surface-section px-4 py-8 md:px-6 lg:px-8" id="projects">
            <div className="text-center mb-5">
                <h2 className="text-900 text-4xl font-bold mb-3">Mis Proyectos</h2>
                <p className="text-600 text-xl">Una selección de mi trabajo como backend.</p>
            </div>

            <Fade direction="up" cascade damping={ 0.1 } triggerOnce delay={ 200 }>
                <div className="grid">
                    {
                        myProjects.map( ( project , index ) => (
                            <div key={ index } className="col-12 md:col-6 lg:col-4 mb-4">
                                <Card
                                    title={project.title}
                                    footer={ () => projectFooter( project ) }
                                    className="h-full flex flex-column"
                                >
                                    <div className="flex flex-column justify-content-between h-full">
                                        <p className="text-700 m-0 line-height-3 mb-4">{ project.description }</p>
                                        <div>
                                        <div className="flex flex-wrap gap-2">
                                            {
                                                project.technologies.map( tech => (
                                                    <Chip key={ tech } label={ tech } className="bg-primary-100 text-primary-800 font-bold" />
                                                ))
                                            }
                                        </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        ))
                    }
                </div>
            </Fade>
        </section>
    );
};