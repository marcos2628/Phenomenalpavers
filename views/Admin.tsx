
import React, { useState, useRef } from 'react';
import { SiteSettings, Service, Project, ContactMessage, BlogPost } from '../types';

interface AdminProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  siteData: any;
  onLogout: () => void;
}

const Admin: React.FC<AdminProps> = ({ isLoggedIn, setIsLoggedIn, siteData, onLogout }) => {
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'SETTINGS' | 'SERVICES' | 'PROJECTS' | 'MESSAGES' | 'BLOG'>('SETTINGS');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteData.settings);
  const [newService, setNewService] = useState({ title: '', description: '', icon: 'fa-swimming-pool', image: '' });
  const [newProject, setNewProject] = useState({ title: '', category: 'Pool Remodeling', location: '', image: '' });
  const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', content: '', image: '', keywords: '', metaDescription: '' });

  const fileRefs = {
    service: useRef<HTMLInputElement>(null),
    project: useRef<HTMLInputElement>(null),
    blog: useRef<HTMLInputElement>(null),
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid Access Code.');
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = e => reject(e);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'service' | 'project' | 'blog') => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await convertToBase64(file);
      if (type === 'service') setNewService({ ...newService, image: base64 });
      if (type === 'project') setNewProject({ ...newProject, image: base64 });
      if (type === 'blog') setNewBlog({ ...newBlog, image: base64 });
    }
  };

  const clearForm = (type: 'service' | 'project' | 'blog') => {
    setEditingId(null);
    if (type === 'service') {
      setNewService({ title: '', description: '', icon: 'fa-swimming-pool', image: '' });
      if (fileRefs.service.current) fileRefs.service.current.value = '';
    } else if (type === 'project') {
      setNewProject({ title: '', category: 'Pool Remodeling', location: '', image: '' });
      if (fileRefs.project.current) fileRefs.project.current.value = '';
    } else {
      setNewBlog({ title: '', excerpt: '', content: '', image: '', keywords: '', metaDescription: '' });
      if (fileRefs.blog.current) fileRefs.blog.current.value = '';
    }
  };

  // --- CRUD HANDLERS ---
  const saveService = () => {
    if (editingId) siteData.updateService({ ...newService, id: editingId });
    else siteData.addService(newService);
    clearForm('service');
  };

  const saveProject = () => {
    if (editingId) siteData.updateProject({ ...newProject, id: editingId });
    else siteData.addProject(newProject);
    clearForm('project');
  };

  const saveBlog = () => {
    if (editingId) {
      const original = siteData.blogPosts.find((p: any) => p.id === editingId);
      siteData.updateBlogPost({ ...original, ...newBlog, id: editingId });
    } else siteData.addBlogPost(newBlog);
    clearForm('blog');
  };

  const editItem = (item: any, type: 'service' | 'project' | 'blog') => {
    setEditingId(item.id);
    if (type === 'service') setNewService({ title: item.title, description: item.description, icon: item.icon, image: item.image });
    if (type === 'project') setNewProject({ title: item.title, category: item.category, location: item.location, image: item.image });
    if (type === 'blog') setNewBlog({ title: item.title, excerpt: item.excerpt, content: item.content, image: item.image, keywords: item.keywords, metaDescription: item.metaDescription });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center">
          <div className="w-20 h-20 bg-blue-900 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-3xl shadow-lg">
            <i className="fas fa-lock"></i>
          </div>
          <h1 className="text-2xl font-heading font-bold uppercase text-blue-900 mb-8">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              placeholder="Enter Password" 
              className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-900" 
              onChange={e => setPassword(e.target.value)}
            />
            {error && <p className="text-red-500 font-bold text-xs">{error}</p>}
            <button className="w-full bg-blue-900 text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-black transition-all">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  const groupedProjects = siteData.projects.reduce((acc: any, p: Project) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 h-screen sticky top-0 p-6 flex flex-col">
        <div className="mb-10 px-2">
          <h2 className="text-xl font-heading font-bold text-blue-900">Phenomenal</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Management Portal</p>
        </div>
        
        <nav className="flex-grow space-y-2">
          {[
            { id: 'SETTINGS', icon: 'fa-cog', label: 'General Info' },
            { id: 'SERVICES', icon: 'fa-list-ul', label: 'Services' },
            { id: 'PROJECTS', icon: 'fa-th-large', label: 'Portfolio' },
            { id: 'BLOG', icon: 'fa-bullhorn', label: 'SEO Blog' },
            { id: 'MESSAGES', icon: 'fa-envelope', label: 'Leads' }
          ].map((tab: any) => (
            <button 
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setEditingId(null); }}
              className={`w-full flex items-center space-x-4 p-4 rounded-2xl font-bold uppercase text-[11px] tracking-widest transition-all ${
                activeTab === tab.id ? 'bg-blue-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <i className={`fas ${tab.icon} w-5`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <button onClick={onLogout} className="mt-auto p-4 text-slate-400 hover:text-red-600 font-bold uppercase text-[10px] text-left">
          <i className="fas fa-sign-out-alt mr-2"></i> Log Out
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto">
        
        {/* TAB: SETTINGS */}
        {activeTab === 'SETTINGS' && (
          <div className="max-w-4xl animate-fade-in">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 border-b pb-4">SITE IDENTITY</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Company Name</label>
                <input type="text" className="w-full p-4 border rounded-xl" value={settingsForm.companyName} onChange={e => setSettingsForm({...settingsForm, companyName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Phone</label>
                <input type="text" className="w-full p-4 border rounded-xl" value={settingsForm.phone} onChange={e => setSettingsForm({...settingsForm, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Hero Headline</label>
                <textarea rows={2} className="w-full p-4 border rounded-xl" value={settingsForm.heroTitle} onChange={e => setSettingsForm({...settingsForm, heroTitle: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Hero Subheadline</label>
                <textarea rows={2} className="w-full p-4 border rounded-xl" value={settingsForm.heroSubTitle} onChange={e => setSettingsForm({...settingsForm, heroSubTitle: e.target.value})} />
              </div>
              <button onClick={() => {siteData.updateSettings(settingsForm); alert('Settings Saved!');}} className="bg-blue-900 text-white px-10 py-4 rounded-2xl font-bold uppercase text-xs tracking-widest mt-4">Save Configuration</button>
            </div>
          </div>
        )}

        {/* TAB: SERVICES */}
        {activeTab === 'SERVICES' && (
          <div className="max-w-5xl animate-fade-in space-y-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 border-b pb-4">{editingId ? 'EDIT SERVICE' : 'NEW SERVICE'}</h2>
            <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Service Name" className="p-4 border rounded-xl" value={newService.title} onChange={e => setNewService({...newService, title: e.target.value})} />
                <div className="flex items-center space-x-4 border rounded-xl p-2 bg-slate-50">
                  {newService.image && <img src={newService.image} className="w-12 h-12 object-cover rounded-lg" />}
                  <input type="file" ref={fileRefs.service} accept="image/*" className="text-[10px]" onChange={e => handleFileUpload(e, 'service')} />
                </div>
              </div>
              <textarea placeholder="Service Description..." className="w-full p-4 border rounded-xl h-32" value={newService.description} onChange={e => setNewService({...newService, description: e.target.value})} />
              <div className="flex space-x-4">
                <button onClick={saveService} className="flex-grow bg-blue-900 text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest">{editingId ? 'Update Service' : 'Add Service'}</button>
                {editingId && <button onClick={() => clearForm('service')} className="bg-slate-200 px-8 rounded-xl font-bold uppercase text-[10px]">Cancel</button>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 mt-12">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Live Services</h3>
              {siteData.services.map((s: Service) => (
                <div key={s.id} className="bg-white p-4 rounded-2xl border flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <img src={s.image} className="w-14 h-14 object-cover rounded-xl shadow-sm" />
                    <span className="font-bold text-slate-800 uppercase text-xs">{s.title}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => editItem(s, 'service')} className="w-10 h-10 border rounded-xl text-blue-600 hover:bg-blue-50 transition-colors"><i className="fas fa-edit text-xs"></i></button>
                    <button onClick={() => siteData.deleteService(s.id)} className="w-10 h-10 border rounded-xl text-red-500 hover:bg-red-50 transition-colors"><i className="fas fa-trash text-xs"></i></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PROJECTS (PORTFOLIO) */}
        {activeTab === 'PROJECTS' && (
          <div className="max-w-6xl animate-fade-in space-y-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 border-b pb-4">{editingId ? 'EDIT WORK' : 'ADD NEW WORK'}</h2>
            <div className="bg-white p-8 rounded-3xl shadow-sm border grid grid-cols-1 md:grid-cols-3 gap-6">
              <input type="text" placeholder="Project Name" className="p-4 border rounded-xl" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} />
              <input type="text" placeholder="Location" className="p-4 border rounded-xl" value={newProject.location} onChange={e => setNewProject({...newProject, location: e.target.value})} />
              <select className="p-4 border rounded-xl font-bold" value={newProject.category} onChange={e => setNewProject({...newProject, category: e.target.value})}>
                <option>Pool Remodeling</option>
                <option>Driveways</option>
                <option>Patios</option>
                <option>Pavers Installation</option>
                <option>Outdoor Renovations</option>
              </select>
              <div className="md:col-span-2 flex items-center space-x-4 border rounded-xl p-4 bg-slate-50">
                {newProject.image && <img src={newProject.image} className="w-16 h-16 object-cover rounded-xl shadow-md" />}
                <input type="file" ref={fileRefs.project} accept="image/*" className="text-xs" onChange={e => handleFileUpload(e, 'project')} />
              </div>
              <div className="flex space-x-2">
                 <button onClick={saveProject} className="flex-grow bg-blue-900 text-white rounded-xl font-bold uppercase text-xs">{editingId ? 'Save Changes' : 'Publish Work'}</button>
                 {editingId && <button onClick={() => clearForm('project')} className="bg-slate-200 px-6 rounded-xl font-bold">X</button>}
              </div>
            </div>

            <div className="space-y-16 mt-16">
              {Object.keys(groupedProjects).map(cat => (
                <div key={cat} className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <h3 className="text-xl font-heading font-bold text-blue-900 uppercase">{cat}</h3>
                    <div className="flex-grow h-[1px] bg-slate-200"></div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {groupedProjects[cat].map((p: Project) => (
                      <div key={p.id} className="relative group rounded-2xl overflow-hidden aspect-square border-2 border-transparent hover:border-blue-900 transition-all">
                        <img src={p.image} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                           <p className="text-[10px] text-white font-bold text-center mb-4 uppercase">{p.title}</p>
                           <div className="flex space-x-2">
                             <button onClick={() => editItem(p, 'project')} className="w-8 h-8 bg-white text-blue-900 rounded-lg flex items-center justify-center"><i className="fas fa-edit text-[10px]"></i></button>
                             <button onClick={() => siteData.deleteProject(p.id)} className="w-8 h-8 bg-white text-red-600 rounded-lg flex items-center justify-center"><i className="fas fa-trash text-[10px]"></i></button>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: BLOG & SEO */}
        {activeTab === 'BLOG' && (
          <div className="max-w-5xl animate-fade-in space-y-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 border-b pb-4">ARTICLES & SEO</h2>
            <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-6">
              <input type="text" placeholder="Article Title" className="w-full p-4 border rounded-xl text-lg font-bold" value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-blue-600 uppercase">SEO Keywords (Comma Separated)</label>
                  <input type="text" placeholder="pool remodel florida, best pavers, etc" className="w-full p-4 border rounded-xl" value={newBlog.keywords} onChange={e => setNewBlog({...newBlog, keywords: e.target.value})} />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-blue-600 uppercase">Meta Description (For Google Search)</label>
                   <input type="text" placeholder="Short description for search results" className="w-full p-4 border rounded-xl" value={newBlog.metaDescription} onChange={e => setNewBlog({...newBlog, metaDescription: e.target.value})} />
                </div>
              </div>

              <div className="flex items-center space-x-4 border rounded-xl p-4 bg-slate-50">
                {newBlog.image && <img src={newBlog.image} className="w-20 h-20 object-cover rounded-xl shadow" />}
                <input type="file" ref={fileRefs.blog} accept="image/*" onChange={e => handleFileUpload(e, 'blog')} />
              </div>

              <textarea placeholder="Brief Excerpt..." className="w-full p-4 border rounded-xl h-24" value={newBlog.excerpt} onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})} />
              <textarea placeholder="Write full content here..." className="w-full p-4 border rounded-xl min-h-[400px]" value={newBlog.content} onChange={e => setNewBlog({...newBlog, content: e.target.value})} />
              
              <div className="flex space-x-4">
                 <button onClick={saveBlog} className="flex-grow bg-blue-900 text-white py-5 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] shadow-xl">{editingId ? 'Save Article Changes' : 'Publish Optimized Article'}</button>
                 {editingId && <button onClick={() => clearForm('blog')} className="bg-slate-200 px-10 rounded-2xl font-bold">Cancel</button>}
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Published Articles</h3>
               {siteData.blogPosts.map((post: BlogPost) => (
                 <div key={post.id} className="bg-white p-6 rounded-2xl border flex items-center justify-between group hover:border-blue-900 transition-all">
                    <div className="flex items-center space-x-6">
                       <img src={post.image} className="w-16 h-16 object-cover rounded-xl shadow-sm" />
                       <div>
                          <p className="font-bold text-slate-900 uppercase text-sm mb-1">{post.title}</p>
                          <div className="flex space-x-4">
                             <span className="text-[9px] font-bold text-blue-600 uppercase">SEO OK</span>
                             <span className="text-[9px] font-bold text-slate-400 uppercase">{post.date}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex space-x-2">
                       <button onClick={() => editItem(post, 'blog')} className="w-10 h-10 border rounded-xl text-blue-600 hover:bg-blue-50"><i className="fas fa-edit"></i></button>
                       <button onClick={() => siteData.deleteBlogPost(post.id)} className="w-10 h-10 border rounded-xl text-red-500 hover:bg-red-50"><i className="fas fa-trash"></i></button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* TAB: LEADS */}
        {activeTab === 'MESSAGES' && (
          <div className="max-w-5xl animate-fade-in space-y-8">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 border-b pb-4">INCOMING LEADS</h2>
            {siteData.messages.length === 0 ? (
               <div className="bg-white p-20 text-center rounded-3xl border border-dashed text-slate-300">
                  <i className="fas fa-inbox text-5xl mb-4"></i>
                  <p className="font-bold uppercase text-xs tracking-widest">No messages yet.</p>
               </div>
            ) : (
              <div className="space-y-6">
                {siteData.messages.map((m: ContactMessage) => (
                  <div key={m.id} className="bg-white p-8 rounded-3xl border relative group">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h4 className="text-xl font-bold text-blue-900 mb-1">{m.name}</h4>
                        <div className="flex space-x-4 text-[10px] font-bold text-slate-400 uppercase">
                          <span><i className="fas fa-phone mr-1"></i> {m.phone}</span>
                          <span><i className="fas fa-envelope mr-1"></i> {m.email}</span>
                          <span><i className="fas fa-clock mr-1"></i> {m.date}</span>
                        </div>
                      </div>
                      <button onClick={() => siteData.deleteMessage(m.id)} className="text-slate-300 hover:text-red-500 transition-colors"><i className="fas fa-trash"></i></button>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 italic text-slate-600 text-sm leading-relaxed">
                      "{m.message}"
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
