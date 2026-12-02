import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, description, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-[hsl(180,100%,50%)] transition-all duration-300 hover:shadow-xl"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="bg-gradient-to-br from-[hsl(180,100%,50%)] to-[hsl(220,80%,50%)] p-4 rounded-full">
          <Icon size={32} className="text-white" />
        </div>
        <h3 className="text-xl font-bold text-[hsl(220,80%,18%)]">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;