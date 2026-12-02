import { useState, useEffect, useCallback, useMemo } from 'react';
import pb from '@/lib/pocketbaseClient.js';

export const usePageSections = (pageName) => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSections = useCallback(async () => {
    if (!pageName) return;
    setLoading(true);
    setError(null);
    try {
      const records = await pb.collection('page_sections').getFullList({
        filter: `pageName="${pageName}"`,
        sort: '+displayOrder',
        $autoCancel: false
      });
      setSections(records);
    } catch (err) {
      console.error(`Error fetching sections for ${pageName}:`, err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [pageName]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const getSection = useCallback((sectionName) => {
    return sections.find(s => s.sectionName === sectionName);
  }, [sections]);

  const getSectionImage = useCallback((sectionName, fallback = '') => {
    const section = getSection(sectionName);
    return section?.image ? pb.files.getUrl(section, section.image) : fallback;
  }, [getSection]);

  const groupedSections = useMemo(() => {
    return sections.reduce((acc, section) => {
      if (!acc[section.sectionType]) acc[section.sectionType] = [];
      acc[section.sectionType].push(section);
      return acc;
    }, {});
  }, [sections]);

  return { 
    sections, 
    groupedSections, 
    loading, 
    error, 
    refetch: fetchSections, 
    getSection, 
    getSectionImage 
  };
};