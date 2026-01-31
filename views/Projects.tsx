
import React from 'react';
import { Project } from '../types';

const Projects: React.FC<{ siteData: any }> = ({ siteData }) => {
  const categories = [...new Set(siteData.projects.map((p: Project) => p.category))];

  return (
    <div className="pb-20">
      <div className="bg-blue-900 py-24 text-white text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">Nosso Portfolio</h1>
        <p className="text-xl text-blue-100">Veja a diferença Phenomenal em cada categoria de serviço</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 space-y-20">
        {categories.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <i className="fas fa-images text-6xl mb-4 opacity-20"></i>
            <p className="text-xl italic">Nenhum projeto cadastrado ainda.</p>
          </div>
        ) : (
          categories.map((cat: any) => (
            <section key={cat} className="animate-fade-in">
              <div className="flex items-center space-x-4 mb-8">
                <h2 className="text-3xl font-heading font-bold text-gray-900 uppercase tracking-tight">{cat}</h2>
                <div className="flex-grow h-px bg-gray-200"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {siteData.projects
                  .filter((p: Project) => p.category === cat)
                  .map((project: Project) => (
                    <div key={project.id} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3] bg-gray-200">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                        <h3 className="text-white text-2xl font-bold mb-1 uppercase font-heading">{project.title}</h3>
                        <p className="text-blue-400 text-sm flex items-center space-x-2 font-bold uppercase tracking-widest">
                          <i className="fas fa-map-marker-alt"></i>
                          <span>{project.location}</span>
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
};

export default Projects;
