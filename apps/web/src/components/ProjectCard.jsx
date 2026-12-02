import React from 'react';
import { Link } from 'react-router-dom';
import { History, Calendar, ArrowRight } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border group hover:-translate-y-1 transition-all duration-300 flex flex-col h-full hover:shadow-xl">
      <Link to={`/recent-projects/${project.id}`} className="relative h-64 bg-muted block overflow-hidden shrink-0">
        {project.image ? (
          <img 
            src={pb.files.getUrl(project, project.image)} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground/30 group-hover:scale-105 transition-transform duration-500">
            <History className="w-16 h-16" />
          </div>
        )}
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <Link to={`/recent-projects/${project.id}`}>
          <h3 className="text-2xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {project.title}
          </h3>
        </Link>
        
        {project.date && (
          <div className="flex items-center text-sm font-medium text-muted-foreground mb-4 bg-muted/50 w-fit px-3 py-1 rounded-full">
            <Calendar className="w-4 h-4 mr-2 text-primary" />
            {new Date(project.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        )}
        
        <p className="text-muted-foreground line-clamp-2 mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>

        <Link 
          to={`/recent-projects/${project.id}`}
          className="inline-flex items-center font-semibold text-primary hover:text-primary/80 transition-colors mt-auto w-fit"
        >
          View Details <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;