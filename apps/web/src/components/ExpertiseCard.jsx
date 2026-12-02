import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, ArrowRight } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

const ExpertiseCard = ({ item }) => {
  return (
    <div className="bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col group h-full">
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 shrink-0">
        {item.icon ? (
          <img 
            src={pb.files.getUrl(item, item.icon)} 
            alt={item.title} 
            className="w-10 h-10 object-contain"
          />
        ) : (
          <Lightbulb className="w-8 h-8" />
        )}
      </div>
      
      <Link to={`/expertise/${item.id}`}>
        <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
      </Link>
      
      <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed flex-grow">
        {item.description}
      </p>
      
      <Link 
        to={`/expertise/${item.id}`}
        className="inline-flex items-center font-semibold text-primary hover:text-primary/80 transition-colors mt-auto w-fit"
      >
        Read More <ArrowRight className="w-4 h-4 ml-2" />
      </Link>
    </div>
  );
};

export default ExpertiseCard;