import { useState, useEffect } from 'react';
import { Service, Project, ContactMessage, SiteSettings, BlogPost } from './types.ts';
import { DEFAULT_SETTINGS, DEFAULT_SERVICES, DEFAULT_PROJECTS } from './constants.tsx';

const API_URL = 'api.php';

export function useSiteData() {
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}?action=load_all`)
      .then(async res => {
        if (!res.ok) {
          throw new Error(`Server returned status ${res.status}: ${res.statusText}`);
        }
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch (e) {
          console.error("Malformed JSON response from server:", text);
          throw new Error("Invalid server response format (Not JSON)");
        }
      })
      .then(data => {
        if (data.error) {
           console.warn("API reported an error, using defaults:", data.error);
           setIsLoaded(true);
           return;
        }
        
        if (data.settings) setSettings(data.settings);
        
        if (data.services && Array.isArray(data.services) && data.services.length > 0) {
          setServices(data.services.map((s: any) => ({ 
            ...s, 
            id: s.id.toString(),
            image: s.image_data 
          })));
        }
        
        if (data.projects && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects.map((p: any) => ({ 
            ...p, 
            id: p.id.toString(),
            image: p.image_data 
          })));
        }
        
        if (data.blogPosts && Array.isArray(data.blogPosts)) {
          setBlogPosts(data.blogPosts.map((b: any) => ({ 
            ...b, 
            id: b.id.toString(),
            image: b.image_data 
          })));
        }
        
        if (data.messages && Array.isArray(data.messages)) setMessages(data.messages);
        setIsLoaded(true);
      })
      .catch(err => {
        console.log("API logic fallback: Using default local data.");
        setIsLoaded(true);
      });
  }, []);

  const updateSettings = async (s: SiteSettings) => {
    setSettings(s);
    try {
      await fetch(`${API_URL}?action=update_settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s)
      });
    } catch (e) {
      console.error("Failed to save settings to server:", e);
    }
  };

  const addMessage = async (m: Omit<ContactMessage, 'id' | 'date'>) => {
    const newMessage = { ...m, id: Date.now().toString(), date: new Date().toLocaleString() };
    setMessages([newMessage, ...messages]);
    try {
      await fetch(`${API_URL}?action=save_message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(m)
      });
    } catch (e) {}
  };

  const addService = async (s: Omit<Service, 'id'>) => {
    try {
      const res = await fetch(`${API_URL}?action=add_service`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s)
      });
      const data = await res.json();
      setServices([...services, { ...s, id: (data.id || Date.now()).toString() }]);
    } catch (e) {
      setServices([...services, { ...s, id: Date.now().toString() }]);
    }
  };

  const deleteService = async (id: string) => {
    setServices(services.filter(s => s.id !== id));
    try {
      await fetch(`${API_URL}?action=delete_item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table: 'services', id })
      });
    } catch (e) {}
  };

  const addProject = async (p: Omit<Project, 'id'>) => {
    const newProj = { ...p, id: Date.now().toString() };
    setProjects([newProj, ...projects]);
    try {
      await fetch(`${API_URL}?action=add_project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      });
    } catch (e) {}
  };

  const deleteProject = async (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    try {
      await fetch(`${API_URL}?action=delete_item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table: 'projects', id })
      });
    } catch (e) {}
  };

  const deleteMessage = async (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
    try {
      await fetch(`${API_URL}?action=delete_item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table: 'contact_messages', id })
      });
    } catch (e) {}
  };

  const addBlogPost = async (p: any) => {
    const newPost = { ...p, id: Date.now().toString(), date: new Date().toLocaleDateString(), author: 'Admin' };
    setBlogPosts([newPost, ...blogPosts]);
    try {
      await fetch(`${API_URL}?action=add_blog`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(p)
      });
    } catch (e) {}
  }; 
  
  const updateBlogPost = (p: any) => {};
  const deleteBlogPost = (id: string) => {
    setBlogPosts(blogPosts.filter(b => b.id !== id));
  };
  const updateService = (s: any) => {};
  const updateProject = (p: any) => {};

  return {
    services, projects, blogPosts, messages, settings, isLoaded,
    updateSettings, addMessage, addService, updateService, deleteService,
    addProject, updateProject, deleteProject, deleteMessage,
    addBlogPost, updateBlogPost, deleteBlogPost
  };
}