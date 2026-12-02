import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Trash2, Download, Search, CheckCircle, XCircle } from 'lucide-react';

const TABS = ['HireUs', 'Booking', 'Contact'];

const FormSubmissionsPage = () => {
  const [activeTab, setActiveTab] = useState('HireUs');
  const [submissions, setSubmissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSubmissions();
  }, [activeTab]);

  const fetchSubmissions = async () => {
    setIsLoading(true);
    try {
      const records = await pb.collection('form_submissions').getList(1, 100, {
        filter: `formType="${activeTab}"`,
        sort: '-created',
        $autoCancel: false
      });
      setSubmissions(records.items);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      try {
        await pb.collection('form_submissions').delete(id, { $autoCancel: false });
        setSubmissions(submissions.filter(sub => sub.id !== id));
      } catch (error) {
        console.error('Error deleting submission:', error);
      }
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'confirmed' ? 'pending' : 'confirmed';
    try {
      await pb.collection('form_submissions').update(id, { status: newStatus }, { $autoCancel: false });
      setSubmissions(submissions.map(sub => sub.id === id ? { ...sub, status: newStatus } : sub));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const downloadCSV = () => {
    if (submissions.length === 0) return;
    
    const headers = Object.keys(submissions[0]).filter(k => !['collectionId', 'collectionName', 'expand'].includes(k));
    const csvContent = [
      headers.join(','),
      ...submissions.map(row => headers.map(header => `"${(row[header] || '').toString().replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `${activeTab}_submissions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredSubmissions = submissions.filter(sub => 
    (sub.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (sub.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (sub.phone || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout title="Form Submissions">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="flex overflow-x-auto border-b border-gray-200 hide-scrollbar">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? 'border-b-2 border-[var(--admin-cyan)] text-[var(--admin-cyan)] bg-gray-50' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab === 'HireUs' ? 'Hire Us Requests' : tab === 'Booking' ? 'Site Bookings' : 'Contact Messages'}
            </button>
          ))}
        </div>
        <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search name, email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-[var(--admin-cyan)] outline-none text-sm"
            />
          </div>
          <button onClick={downloadCSV} className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center">
            <Download size={16} className="mr-2" /> Export CSV
          </button>
        </div>
      </div>

      <div className="admin-card p-0 overflow-hidden">
        {isLoading ? (
          <div className="py-12 text-center text-gray-500">Loading submissions...</div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="py-12 text-center text-gray-500">No submissions found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Info</th>
                  {activeTab === 'HireUs' && (
                    <>
                      <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Project Details</th>
                      <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                    </>
                  )}
                  {activeTab === 'Booking' && (
                    <>
                      <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Requested Slot</th>
                      <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </>
                  )}
                  {activeTab === 'Contact' && (
                    <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                  )}
                  <th className="px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(sub.created).toLocaleDateString()}<br/>
                      <span className="text-xs">{new Date(sub.created).toLocaleTimeString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{sub.name}</div>
                      <div className="text-sm text-gray-500">{sub.email}</div>
                      <div className="text-sm text-gray-500">{sub.phone}</div>
                    </td>
                    
                    {activeTab === 'HireUs' && (
                      <>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900"><span className="font-medium">Type:</span> {sub.propertyType}</div>
                          <div className="text-sm text-gray-900"><span className="font-medium">Service:</span> {sub.service}</div>
                          <div className="text-sm text-gray-500 truncate max-w-xs" title={sub.description}>{sub.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {sub.budget}
                        </td>
                      </>
                    )}

                    {activeTab === 'Booking' && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{sub.bookingDate ? new Date(sub.bookingDate).toLocaleDateString() : 'N/A'}</div>
                          <div className="text-sm text-gray-500">{sub.bookingTime}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button 
                            onClick={() => toggleStatus(sub.id, sub.status)}
                            className={`inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              sub.status === 'confirmed' ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                            }`}
                          >
                            {sub.status === 'confirmed' ? <CheckCircle size={14} className="mr-1" /> : <XCircle size={14} className="mr-1" />}
                            {sub.status || 'pending'}
                          </button>
                        </td>
                      </>
                    )}

                    {activeTab === 'Contact' && (
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 font-medium mb-1">{sub.service}</div>
                        <div className="text-sm text-gray-500 line-clamp-2 max-w-md" title={sub.message}>{sub.message}</div>
                      </td>
                    )}

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleDelete(sub.id)} className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default FormSubmissionsPage;