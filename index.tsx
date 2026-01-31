
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- TYPES ---
type View = 'HOME' | 'ABOUT' | 'SERVICES' | 'PROJECTS' | 'BLOG' | 'CONTACT' | 'ADMIN';

interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
    image: string;
}

interface Project {
    id: string;
    title: string;
    category: string;
    location: string;
    image: string;
}

interface Post {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
}

// --- INITIAL DATA ---
const DEFAULT_SERVICES: Service[] = [
    { id: '1', title: 'Pool Remodeling', description: 'Luxury resurfacing and custom tile work for Florida backyards.', icon: 'fa-swimming-pool', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800' },
    { id: '2', title: 'Paver Installation', description: 'High-end brick and stone patterns for decks and patios.', icon: 'fa-th-large', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800' },
    { id: '3', title: 'Custom Driveways', description: 'Durable, beautiful entrances built to withstand heavy traffic.', icon: 'fa-car', image: 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e84?q=80&w=800' }
];

const DEFAULT_POSTS: Post[] = [
    { id: '1', title: '5 Trends for Florida Pools in 2024', excerpt: 'Discover the latest materials and designs trending in the Sunshine State.', content: 'Full article content here...', image: 'https://images.unsplash.com/photo-1560749003-d4b1e1899181?q=80&w=800', date: 'Oct 24, 2023' },
    { id: '2', title: 'Maintaining Your Pavers', excerpt: 'How to keep your driveway looking new despite the Florida humidity.', content: 'Full maintenance guide...', image: 'https://images.unsplash.com/photo-1591389067445-689369324422?q=80&w=800', date: 'Nov 12, 2023' }
];

// --- COMPONENTS ---

const Navbar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const links: { id: View, label: string }[] = [
        { id: 'HOME', label: 'Home' },
        { id: 'ABOUT', label: 'About' },
        { id: 'SERVICES', label: 'Services' },
        { id: 'PROJECTS', label: 'Portfolio' },
        { id: 'BLOG', label: 'Blog' },
        { id: 'CONTACT', label: 'Contact' }
    ];

    return (
        <nav className="fixed w-full z-50 glass-nav shadow-sm h-20">
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                <div className="flex items-center cursor-pointer group" onClick={() => setView('HOME')}>
                    <div className="w-10 h-10 bg-brand-navy flex items-center justify-center rounded-xl mr-3 shadow-lg group-hover:bg-brand-blue transition-colors">
                        <i className="fas fa-hammer text-white"></i>
                    </div>
                    <span className="font-heading font-bold text-2xl text-brand-navy tracking-tighter uppercase">Phenomenal <span className="text-brand-blue">Pavers</span></span>
                </div>
                
                <div className="hidden lg:flex items-center space-x-10">
                    {links.map(l => (
                        <button 
                            key={l.id} 
                            onClick={() => setView(l.id)}
                            className={`text-[11px] font-bold uppercase tracking-widest transition-all ${currentView === l.id ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-slate-500 hover:text-brand-navy'}`}
                        >
                            {l.label}
                        </button>
                    ))}
                    <button onClick={() => setView('CONTACT')} className="bg-brand-navy text-white px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-brand-blue shadow-md transition-all">Get Quote</button>
                </div>

                <button className="lg:hidden text-brand-navy text-2xl" onClick={() => setMobileOpen(!mobileOpen)}>
                    <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>
            </div>
            {mobileOpen && (
                <div className="lg:hidden bg-white border-t p-6 flex flex-col space-y-5 shadow-2xl animate-fade">
                    {links.map(l => (
                        <button key={l.id} onClick={() => { setView(l.id); setMobileOpen(false); }} className="text-left font-bold uppercase text-slate-700 text-sm tracking-widest">{l.label}</button>
                    ))}
                </div>
            )}
        </nav>
    );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
    <div className="text-center mb-16 animate-fade">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-4 uppercase">{title}</h2>
        <div className="w-20 h-1.5 bg-brand-blue mx-auto mb-6 rounded-full"></div>
        {subtitle && <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
    </div>
);

// --- VIEWS ---

const Home = ({ setView }: { setView: (v: View) => void }) => (
    <div className="pt-20">
        <section className="relative h-[90vh] flex items-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 to-brand-navy/40 z-10"></div>
            <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="Luxury Pool" />
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-3xl">
                    <span className="bg-brand-accent text-brand-navy px-5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8 inline-block shadow-xl">The Gold Standard in Florida</span>
                    <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 leading-[0.9] uppercase tracking-tighter">Luxury Outdoor <br/>Living Experts</h1>
                    <p className="text-xl md:text-2xl mb-12 text-slate-200 font-light leading-relaxed">Specializing in pool remodeling, high-end pavers, and complete patio transformations across Florida.</p>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <button onClick={() => setView('CONTACT')} className="bg-brand-blue hover:bg-blue-700 px-12 py-5 rounded-xl font-bold uppercase shadow-2xl transition-all transform hover:-translate-y-1">Free Estimate</button>
                        <button onClick={() => setView('PROJECTS')} className="bg-white/10 backdrop-blur border border-white/20 px-12 py-5 rounded-xl font-bold uppercase hover:bg-white/20 transition-all">Our Work</button>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Our Specialties" subtitle="We bring precision engineering and artistic design to every renovation project." />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {DEFAULT_SERVICES.map(s => (
                        <div key={s.id} className="group cursor-pointer">
                            <div className="h-72 rounded-[2.5rem] overflow-hidden mb-8 shadow-lg relative">
                                <img src={s.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={s.title} />
                                <div className="absolute top-6 left-6 bg-brand-navy w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-2xl">
                                    <i className={`fas ${s.icon}`}></i>
                                </div>
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-4 text-brand-navy uppercase">{s.title}</h3>
                            <p className="text-slate-500 mb-6 leading-relaxed">{s.description}</p>
                            <button onClick={() => setView('SERVICES')} className="text-brand-blue font-bold uppercase text-[10px] tracking-widest border-b-2 border-brand-blue pb-1 hover:text-brand-navy hover:border-brand-navy transition-all">Details &rarr;</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section className="bg-brand-navy py-20 text-white">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                    { n: '500+', l: 'Projects Completed' },
                    { n: '15+', l: 'Years Experience' },
                    { n: '100%', l: 'Customer Satisfaction' },
                    { n: 'FL', l: 'Licensed & Insured' }
                ].map((stat, i) => (
                    <div key={i} className="animate-fade">
                        <span className="block text-5xl font-heading font-bold text-brand-accent mb-2">{stat.n}</span>
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">{stat.l}</span>
                    </div>
                ))}
            </div>
        </section>
    </div>
);

const About = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fade">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative h-[600px]">
                <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000" className="w-full h-full object-cover" alt="Construction detail" />
                <div className="absolute inset-0 bg-brand-navy/10"></div>
            </div>
            <div>
                <span className="text-brand-blue font-bold uppercase text-xs tracking-widest mb-4 block">Crafting Quality Since 2008</span>
                <h2 className="text-5xl font-heading font-bold text-brand-navy mb-8 leading-tight uppercase">We Don't Just Install, <br/> We Transform.</h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Phenomenal Pavers was founded with a mission to bring elite craftsmanship to everyday Florida homes. Our humid climate and unique soil conditions require specific knowledge that we've mastered over nearly two decades.
                </p>
                <div className="space-y-6">
                    <div className="flex items-start space-x-5">
                        <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center shrink-0"><i className="fas fa-check"></i></div>
                        <div>
                            <h4 className="font-bold text-brand-navy uppercase text-sm mb-1">Local Materials</h4>
                            <p className="text-slate-500 text-sm">We source the highest-grade pavers tested for UV and moisture resistance.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-5">
                        <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center shrink-0"><i className="fas fa-shield-alt"></i></div>
                        <div>
                            <h4 className="font-bold text-brand-navy uppercase text-sm mb-1">Full Liability</h4>
                            <p className="text-slate-500 text-sm">We carry complete insurance and workers compensation for your peace of mind.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const Blog = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fade">
        <SectionHeader title="Florida Living Blog" subtitle="Tips, trends, and advice on maintaining and upgrading your Florida outdoor spaces." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DEFAULT_POSTS.map(post => (
                <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-xl transition-all">
                    <div className="h-56 overflow-hidden">
                        <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-8">
                        <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest mb-3 block">{post.date}</span>
                        <h3 className="text-xl font-heading font-bold text-brand-navy mb-4 leading-tight group-hover:text-brand-blue transition-colors">{post.title}</h3>
                        <p className="text-slate-500 text-sm mb-6 leading-relaxed">{post.excerpt}</p>
                        <button className="text-brand-navy font-bold uppercase text-[10px] tracking-widest border-b border-brand-navy">Read Article</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Contact = () => {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        
        // Netlify standard AJAX submission
        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData as any).toString(),
        })
        .then(() => setSent(true))
        .catch((error) => alert(error));
    };

    return (
        <div className="pt-32 pb-24 max-w-5xl mx-auto px-6 animate-fade">
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-2 bg-brand-navy p-12 text-white">
                    <h2 className="text-4xl font-heading font-bold mb-8 uppercase leading-none">Get Your <br/> Free Quote</h2>
                    <p className="text-slate-400 mb-10 font-light">Contact us today to schedule your on-site measurement and consultation.</p>
                    <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <i className="fas fa-phone text-brand-accent"></i>
                            <span className="text-sm font-bold">(555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <i className="fas fa-envelope text-brand-accent"></i>
                            <span className="text-sm font-bold">quotes@phenomenalpavers.com</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <i className="fas fa-map-marker-alt text-brand-accent"></i>
                            <span className="text-sm font-bold">Orlando, Florida - Serving Statewide</span>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-3 p-12">
                    {sent ? (
                        <div className="text-center py-20 animate-fade">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                                <i className="fas fa-check"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-brand-navy mb-2">Message Sent!</h3>
                            <p className="text-slate-500">We'll contact you within 24 business hours.</p>
                            <button onClick={() => setSent(false)} className="mt-8 text-brand-blue font-bold uppercase text-xs tracking-widest underline">Send another message</button>
                        </div>
                    ) : (
                        <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="space-y-6">
                            <input type="hidden" name="form-name" value="contact" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Your Name</label>
                                    <input type="text" name="name" required className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Phone Number</label>
                                    <input type="tel" name="phone" required className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="(000) 000-0000" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Email Address</label>
                                <input type="email" name="email" required className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Project Details</label>
                                <textarea name="message" required rows={4} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="E.g., 500sqft pool deck remodel in Orlando..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-brand-blue text-white py-5 rounded-xl font-bold uppercase tracking-widest shadow-xl hover:bg-brand-navy transition-all">Submit Lead &rarr;</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- APP ROOT ---
const App = () => {
    const [view, setView] = useState<View>('HOME');

    // Scroll top on view change
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [view]);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar currentView={view} setView={setView} />
            
            <main className="flex-grow">
                {view === 'HOME' && <Home setView={setView} />}
                {view === 'ABOUT' && <About />}
                {view === 'SERVICES' && (
                    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fade">
                        <SectionHeader title="Expert Services" subtitle="A comprehensive suite of outdoor renovation solutions for Florida homeowners." />
                        <div className="space-y-24">
                            {DEFAULT_SERVICES.map((s, idx) => (
                                <div key={s.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                                    <div className="w-full lg:w-1/2 h-[450px] overflow-hidden rounded-[3rem] shadow-2xl relative">
                                        <img src={s.image} className="w-full h-full object-cover" alt={s.title} />
                                        <div className="absolute top-10 left-10 bg-brand-navy w-16 h-16 rounded-2xl flex items-center justify-center text-2xl text-white shadow-2xl">
                                            <i className={`fas ${s.icon}`}></i>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-4xl font-heading font-bold text-brand-navy mb-6 uppercase tracking-tight">{s.title}</h3>
                                        <p className="text-slate-600 text-lg leading-relaxed mb-10">{s.description} We ensure that your base is properly compacted and leveled before laying a single stone, guaranteeing a perfect finish that lasts for years.</p>
                                        <ul className="space-y-4 mb-12">
                                            {['Free On-Site Measurements', '3D Design Visualization', 'Permit Assistance', 'Lifetime Structural Warranty'].map((f, i) => (
                                                <li key={i} className="flex items-center text-brand-blue font-bold uppercase text-[10px] tracking-widest">
                                                    <i className="fas fa-check-circle mr-3 text-lg"></i> {f}
                                                </li>
                                            ))}
                                        </ul>
                                        <button onClick={() => setView('CONTACT')} className="bg-brand-navy text-white px-10 py-5 rounded-xl font-bold uppercase text-xs tracking-widest shadow-xl hover:bg-brand-blue transition-all">Start Your Project</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {view === 'PROJECTS' && (
                    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fade">
                        <SectionHeader title="Our Work Portfolio" subtitle="Visual evidence of our commitment to excellence across Florida." />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="group relative aspect-square rounded-[2rem] overflow-hidden shadow-lg">
                                    <img src={`https://picsum.photos/seed/pavers-${i}/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt="Work sample" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-8">
                                        <h4 className="text-white font-heading font-bold text-xl uppercase">Florida Project #{i}</h4>
                                        <p className="text-brand-accent text-[9px] font-bold uppercase tracking-widest">Orlando, FL • 2024</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {view === 'BLOG' && <Blog />}
                {view === 'CONTACT' && <Contact />}
            </main>

            <footer className="bg-slate-900 text-white py-20 mt-20">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-heading font-bold mb-6 uppercase tracking-tight">Phenomenal <span className="text-brand-blue">Pavers</span></h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-8 font-light">The premier choice for luxury outdoor transformations in Florida. We deliver art and engineering in every stone.</p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-xl hover:bg-brand-blue transition-colors"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-xl hover:bg-brand-blue transition-colors"><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-8 uppercase tracking-widest text-brand-accent">Services</h4>
                        <ul className="space-y-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">
                            <li><button onClick={() => setView('SERVICES')} className="hover:text-white transition-colors">Pool Remodeling</button></li>
                            <li><button onClick={() => setView('SERVICES')} className="hover:text-white transition-colors">Paver Installation</button></li>
                            <li><button onClick={() => setView('SERVICES')} className="hover:text-white transition-colors">Driveways</button></li>
                            <li><button onClick={() => setView('SERVICES')} className="hover:text-white transition-colors">Retaining Walls</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-8 uppercase tracking-widest text-brand-accent">Company</h4>
                        <ul className="space-y-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">
                            <li><button onClick={() => setView('ABOUT')} className="hover:text-white transition-colors">About Us</button></li>
                            <li><button onClick={() => setView('PROJECTS')} className="hover:text-white transition-colors">Portfolio</button></li>
                            <li><button onClick={() => setView('BLOG')} className="hover:text-white transition-colors">Industry News</button></li>
                            <li><button onClick={() => setView('CONTACT')} className="hover:text-white transition-colors">Careers</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-8 uppercase tracking-widest text-brand-accent">Florida Office</h4>
                        <p className="text-slate-400 text-sm mb-4 leading-loose font-medium">Orlando, Florida <br/> (555) 123-4567 <br/> Mon-Fri: 8am - 6pm</p>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 text-center text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">
                    &copy; {new Date().getFullYear()} Phenomenal Pavers Florida. Licensed, Insured & Bonded.
                </div>
            </footer>
        </div>
    );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
