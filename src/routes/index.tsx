import { Link, createFileRoute } from '@tanstack/react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Layout, 
  MessageSquare, 
  Play, 
  Plus, 
  Rocket, 
  Smartphone, 
  Star, 
  Zap,
  ChevronRight,
  Github,
  Linkedin,
  Twitter,
  Phone,
  Mail
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/src/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute('/' as any)({
  component: HomeComponent,
});

function HomeComponent() {
  const [activeService, setActiveService] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      title: 'FULL-STACK DEVELOPMENT',
      description: 'We build robust, scalable web applications using modern stacks like React, Node.js, and TanStack.',
      icon: <Code2 size={24} />,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'MOBILE ENGINEERING',
      description: 'Native and cross-platform mobile apps that provide seamless experiences across iOS and Android.',
      icon: <Smartphone size={24} />,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'CLOUD ARCHITECTURE',
      description: 'Optimizing infrastructure for performance, security, and cost-efficiency using AWS and GCP.',
      icon: <Cpu size={24} />,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'UI/UX ENGINEERING',
      description: 'Bridging the gap between design and code with high-fidelity, interactive user interfaces.',
      icon: <Layout size={24} />,
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const works = [
    {
      title: 'Nova Pulse',
      category: 'Web Development',
      client: 'Lumovia Life',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Pixel Drift',
      category: 'Mobile App',
      client: 'Ser Wellness',
      image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Motion Echo',
      category: 'Cloud Platform',
      client: 'Elivara Natu',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Fusion Frame',
      category: 'E-commerce',
      client: 'Nuvoria Balance',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah L.',
      role: 'Founder of Lumovia',
      text: 'Nova Dev Team transformed our vision into a high-performance reality. Their technical expertise is unmatched.',
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Maya K.',
      role: 'CEO of Nexora Systems',
      text: 'The most professional development team we have worked with. They delivered ahead of schedule and exceeded expectations.',
      avatar: 'https://i.pravatar.cc/150?u=maya'
    },
    {
      name: 'James R.',
      role: 'CTO of Orbit Studio',
      text: 'Their cloud architecture solutions saved us 40% in infrastructure costs while increasing speed by 2x.',
      avatar: 'https://i.pravatar.cc/150?u=james'
    }
  ];

  useEffect(() => {
    if (!rootRef.current || shouldReduceMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add('(min-width: 768px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-parallax-image]').forEach((element, index) => {
          gsap.fromTo(
            element,
            {
              yPercent: index % 2 === 0 ? -7 : -4,
              scale: 1.08,
            },
            {
              yPercent: index % 2 === 0 ? 7 : 4,
              ease: 'none',
              scrollTrigger: {
                trigger: element.closest('[data-parallax-section]') ?? element.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-float-y]').forEach((element) => {
          const distance = Number(element.dataset.floatY ?? 24);

          gsap.to(element, {
            y: distance,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section') ?? element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      });

      return () => media.revert();
    }, rootRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const sectionReveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 },
        transition: {
          duration: 0.72,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  const getRevealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: {
            duration: 0.64,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  const getHeroProps = (delay = 0, y = 20) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <div ref={rootRef} className="pt-32">
      {/* Hero Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.p 
              {...getHeroProps()}
              className="text-lg font-medium mb-4"
            >
              Hey there, We're
            </motion.p>
            <motion.h1 
              {...getHeroProps(0.1)}
              className="text-7xl md:text-9xl font-bold tracking-tighter mb-8 leading-[0.9]"
            >
              Nova Dev <br /> Team
            </motion.h1>
            <motion.p 
              {...getHeroProps(0.2)}
              className="text-gray-500 text-lg max-w-md mb-12"
            >
              Engineering high-performance software solutions that stand out. 
              Helping brands scale with cutting-edge technology.
            </motion.p>
            <motion.div 
              {...getHeroProps(0.3)}
              className="flex items-center gap-4"
            >
              <button className="bg-[#C5FF00] text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                Let's Connect
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
                </div>
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 0.8,
                      delay: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="relative aspect-square bg-gray-200 rounded-3xl overflow-hidden group"
              data-parallax-section
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Team" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 will-change-transform"
                data-parallax-image
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                {[Globe, Github, Linkedin, Twitter].map((Icon, i) => (
                  <div key={i} className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C5FF00] transition-colors cursor-pointer">
                    <Icon size={18} />
                  </div>
                ))}
              </div>
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">Available for new projects</span>
              </div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div 
              initial={shouldReduceMotion ? undefined : { opacity: 0, x: 50 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 0.7,
                      delay: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="absolute -right-12 top-1/2 -translate-y-1/2 hidden xl:block bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-[240px]"
            >
              <p className="text-xs text-gray-400 mb-2 uppercase tracking-widest font-bold">Firm of the Year 2025</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">Digital Engineering</h3>
              <div className="flex -space-x-3 mb-4">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" />
                ))}
              </div>
              <p className="text-sm font-bold">5K+ <span className="text-gray-400 font-normal">Clients Worldwide</span></p>
              <p className="text-xs text-gray-400">Loved by founders globally</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <motion.section className="px-6 py-12 border-y border-gray-100 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-8" {...getRevealProps()}>
            Trusted by 20+ best companies
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale"
            {...getRevealProps(0.08)}
          >
            {['Logoisum', 'Logoisum', 'Logoisum', 'Logoisum', 'Logoisum'].map((logo, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-6 h-6 bg-black rounded-full" />
                <span className="font-bold text-xl">{logo}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section id="about" className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div {...getRevealProps()}>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
                We're Nova Dev, a software team with a passion for turning ideas into 
                <span className="text-gray-400"> intuitive, user-first experiences.</span>
              </h2>
              <div className="flex flex-wrap gap-8 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Call Today</p>
                    <p className="text-sm font-bold">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Mail size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Email me</p>
                    <p className="text-sm font-bold">hello@novadev.team</p>
                  </div>
                </div>
              </div>
              <Link
                to="/works"
                className="inline-flex bg-black text-white px-8 py-4 rounded-full font-bold items-center gap-2 hover:bg-black/80 transition-all"
              >
                Explore Our Work
                <ArrowUpRight size={20} className="text-[#C5FF00]" />
              </Link>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-6" {...getRevealProps(0.08)}>
              <div className="aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden" data-parallax-section>
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover grayscale will-change-transform" data-parallax-image />
              </div>
              <div className="aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden mt-12" data-parallax-section data-float-y="-18">
                <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover grayscale will-change-transform" data-parallax-image />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section className="bg-[#1A1A1A] text-white py-24 px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <motion.div
              className="relative w-48 h-32 bg-gray-800 rounded-2xl overflow-hidden flex items-center justify-center"
              data-parallax-section
              {...getRevealProps()}
            >
              <Play fill="white" size={32} />
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 will-change-transform" data-parallax-image />
            </motion.div>
            <motion.h3 className="text-3xl md:text-4xl font-bold text-center lg:text-left flex-1 tracking-tight" {...getRevealProps(0.08)}>
              We are passionate about empowering individuals and businesses to 
              <span className="text-gray-500"> take control of their digital future</span>, user-first experiences.
            </motion.h3>
            <motion.div className="flex gap-12" {...getRevealProps(0.14)}>
              <div>
                <p className="text-5xl font-bold mb-2">10</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Years of Experience</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">200+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Project Complete</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">99%</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Client Satisfaction</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section id="services" className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="flex justify-between items-end mb-16" {...getRevealProps()}>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-widest">Services</span>
              </div>
              <h2 className="text-5xl font-bold tracking-tight">Our <span className="text-gray-400">Services</span></h2>
              <p className="text-gray-500 mt-4">Modern, functional engineering that puts users first.</p>
            </div>
            <Link
              to="/works"
              className="hidden md:inline-flex bg-black text-white px-8 py-3 rounded-full text-sm font-bold items-center gap-2"
            >
              View All Works
              <ArrowUpRight size={18} className="text-[#C5FF00]" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 flex flex-col border-t border-gray-100">
              {services.map((service, i) => (
                <motion.div 
                  key={i}
                  className={cn(
                    "py-12 border-b border-gray-100 cursor-pointer transition-all group",
                    activeService === i ? "opacity-100" : "opacity-50 hover:opacity-80"
                  )}
                  onClick={() => setActiveService(i)}
                  {...getRevealProps(i * 0.06)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-3xl font-bold tracking-tight group-hover:translate-x-2 transition-transform">{service.title}</h3>
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                      activeService === i ? "bg-[#C5FF00] rotate-45" : "bg-gray-100"
                    )}>
                      <Plus size={20} />
                    </div>
                  </div>
                  {activeService === i && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-gray-500 max-w-md"
                    >
                      {service.description}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>
            <motion.div className="lg:col-span-5" {...getRevealProps(0.1)}>
              <div className="sticky top-32 aspect-[4/5] bg-gray-100 rounded-3xl overflow-hidden" data-parallax-section data-float-y="20">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeService}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    src={services[activeService].image} 
                    className="w-full h-full object-cover grayscale will-change-transform"
                    data-parallax-image
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section className="px-6 mb-32" {...sectionReveal}>
        <motion.div className="max-w-7xl mx-auto text-center mb-16" {...getRevealProps()}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest">Why Choose</span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight mb-4">Why <span className="text-gray-400">Choose us</span></h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Combining innovation, strategy, and design to craft powerful digital 
            experiences that drive real results.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Ontime Delivery', desc: 'Crafting visually stunning, user-centered websites tailored to your brand.', icon: <Zap /> },
            { title: 'Creative Innovation', desc: 'Pushing boundaries with unique solutions that set you apart.', icon: <Star /> },
            { title: 'Continuous Learning', desc: 'Staying ahead of the curve with the latest tech and trends.', icon: <Rocket /> },
            { title: 'Proven Results', desc: 'A track record of success across diverse industries.', icon: <CheckCircle2 /> }
          ].map((item, i) => (
            <motion.div key={i} className={cn(
              "p-10 rounded-3xl border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-2",
              i === 0 ? "bg-gray-100" : "bg-white"
            )} {...getRevealProps(i * 0.06)}>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Works Grid */}
      <motion.section id="works" className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="flex justify-between items-end mb-16" {...getRevealProps()}>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-widest">Featured Project</span>
              </div>
              <h2 className="text-5xl font-bold tracking-tight">Recent <span className="text-gray-400">Works</span></h2>
              <p className="text-gray-500 mt-4">Combining innovation, strategy, and design to craft powerful experiences.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {works.map((work, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                {...getRevealProps(i * 0.08)}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-gray-100 rounded-3xl overflow-hidden mb-6" data-parallax-section>
                  <img src={work.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 will-change-transform" data-parallax-image />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-bold mb-1">{work.title}</h4>
                    <p className="text-sm text-gray-400">{work.client} - {work.category}</p>
                  </div>
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-[#C5FF00] transition-colors">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="flex justify-center mt-16" {...getRevealProps(0.12)}>
            <Link
              to="/works"
              className="inline-flex bg-black text-white px-12 py-4 rounded-full font-bold items-center gap-2"
            >
              See Our Works
              <div className="w-6 h-6 bg-[#C5FF00] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-black rounded-full" />
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Case Study */}
      <motion.section id="case-study" className="px-6 mb-32" {...sectionReveal}>
        <motion.div className="max-w-7xl mx-auto text-center mb-16" {...getRevealProps()}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest">Case Study</span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight mb-4">Recent <span className="text-gray-400">Case Study</span></h2>
        </motion.div>

        <div className="max-w-7xl mx-auto space-y-12">
          {[1, 2].map(i => (
            <motion.div key={i} className="bg-white rounded-[40px] p-8 md:p-16 border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" {...getRevealProps((i - 1) * 0.08)}>
              <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden flex items-center justify-center p-12" data-parallax-section>
                <div className="relative w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                   <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-20 will-change-transform" data-parallax-image />
                   <div className="absolute inset-0 flex items-center justify-center font-bold text-4xl opacity-10">MOCKUP</div>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-6">FlowWell — Redesigning a Seamless Wellness Experience</h3>
                <p className="text-gray-500 mb-8">
                  Wiz is a modern wellness startup focused on promoting mental and physical 
                  well-being through holistic products and personalized services.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                    <h5 className="font-bold mb-2">Problem</h5>
                    <p className="text-sm text-gray-400">Their existing page lacked clarity, visual appeal.</p>
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">Process</h5>
                    <p className="text-sm text-gray-400">I researched the wellness industry, mapped the user.</p>
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">Solution</h5>
                    <p className="text-sm text-gray-400">Designed a responsive landing page that clearly.</p>
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">Result</h5>
                    <p className="text-sm text-gray-400">+38% increase in signups, 50% drop bounce rate.</p>
                  </div>
                </div>
                <Link
                  to="/works"
                  className="inline-flex bg-black text-white px-8 py-3 rounded-full text-sm font-bold items-center gap-2"
                >
                  See Our Works
                  <ArrowUpRight size={18} className="text-[#C5FF00]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Creative Edge (Skills) */}
      <motion.section className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="flex items-center justify-center gap-2 mb-4" {...getRevealProps()}>
            <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest">Creative Edge</span>
          </motion.div>
          <motion.h2 className="text-5xl font-bold tracking-tight text-center mb-16" {...getRevealProps(0.06)}>
            Our <span className="text-gray-400">Creative</span> Edge
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div className="aspect-[4/5] bg-gray-100 rounded-3xl overflow-hidden relative" data-parallax-section {...getRevealProps()}>
              <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover grayscale will-change-transform" data-parallax-image />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </motion.div>
            <div className="space-y-12">
              {[
                { title: 'Full-Stack Architecture', tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'], desc: 'Focused on creating intuitive, user-centered designs backed by research, testing, and strong visual logic.' },
                { title: 'Cloud Engineering', tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform'], desc: 'Designing scalable infrastructure that handles millions of requests with zero downtime.' },
                { title: 'Mobile Innovation', tags: ['React Native', 'Swift', 'Kotlin', 'Flutter'], desc: 'Crafting seamless mobile experiences that feel native on every device.' }
              ].map((skill, i) => (
                <motion.div key={i} className="group" {...getRevealProps(i * 0.08)}>
                  <h4 className="text-2xl font-bold mb-4 flex items-center gap-4">
                    <span className="text-gray-300">0{i+1}</span>
                    {skill.title}
                  </h4>
                  <p className="text-gray-500 mb-6">{skill.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-500 group-hover:bg-[#C5FF00] group-hover:text-black transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section className="px-6 py-32 bg-gray-50 mb-32 overflow-hidden" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" {...getRevealProps()}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-widest">Testimonial</span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">Client <span className="text-gray-400">Testimonial</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="bg-white p-12 rounded-[40px] border border-gray-100 relative" {...getRevealProps(i * 0.08)}>
                <MessageSquare className="text-[#C5FF00] mb-8" size={40} />
                <p className="text-lg text-gray-600 mb-8 italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} className="w-12 h-12 rounded-full" />
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" {...getRevealProps()}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-widest">Award</span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">Experience & <span className="text-gray-400">Achievements</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden" data-parallax-section {...getRevealProps()}>
               <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover grayscale will-change-transform" data-parallax-image />
            </motion.div>
            <div className="space-y-6">
              {[
                { title: 'Pixel Nova', role: 'Senior Engineering Partner', year: '2024 | 2025', award: '2x Award' },
                { title: 'Designora', role: 'Technical Consultant', year: '2022 | 2023', award: 'Innovation Award' },
                { title: 'VibeForge', role: 'Full-Stack Lead', year: '2021', award: 'Best Startup Tech' },
                { title: 'NovaCraft', role: 'Open Source Contributor', year: '2020', award: 'Community Choice' }
              ].map((item, i) => (
                <motion.div key={i} className="flex items-center justify-between p-8 bg-white rounded-3xl border border-gray-100 hover:bg-gray-50 transition-colors" {...getRevealProps(i * 0.06)}>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-xl">{item.title}</h5>
                      <p className="text-sm text-gray-400">{item.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{item.year}</p>
                    <p className="text-xs text-[#C5FF00] font-bold uppercase">{item.award}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto bg-[#1A1A1A] rounded-[60px] p-12 md:p-24 relative overflow-hidden" data-parallax-section>
          <motion.div className="relative z-10 max-w-2xl" {...getRevealProps()}>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-tight">
              Are You Ready to Make a Real Difference in the World?
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Extraordinary things happen when passionate minds unite—let's create something 
              unforgettable and meaningful, side by side.
            </p>
            <Link
              to="/works"
              className="inline-flex bg-[#C5FF00] text-black px-10 py-5 rounded-full font-bold items-center gap-2 hover:scale-105 transition-transform"
            >
              See Our Works
              <ArrowUpRight size={24} />
            </Link>
          </motion.div>
          
          <motion.div className="absolute right-0 bottom-0 p-12 hidden lg:block" data-float-y="-28" {...getRevealProps(0.1)}>
            <div className="flex flex-col gap-8 text-white">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Trusted by 560+ Happy Clients</p>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=cta-${i}`} className="w-12 h-12 rounded-full border-4 border-[#1A1A1A]" />
                  ))}
                </div>
              </div>
              <div className="flex gap-12">
                <div>
                  <p className="text-4xl font-bold">200+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Completed Projects</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">4.9</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Rating on Marketplaces</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Abstract background elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
        </div>
      </motion.section>

      {/* Blog Section */}
      <motion.section id="blog" className="px-6 mb-32" {...sectionReveal}>
        <div className="max-w-7xl mx-auto">
          <motion.div className="flex justify-between items-end mb-16" {...getRevealProps()}>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[#C5FF00] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-widest">Blog & Article</span>
              </div>
              <h2 className="text-5xl font-bold tracking-tight">Resources & <span className="text-gray-400">Guides</span></h2>
              <p className="text-gray-500 mt-4">Discover expert tips and step-by-step guides to help you learn, grow, and create with confidence.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'How to Create a Stunning Digital Portfolio with NovaPersona', date: 'August 28, 2025', category: 'Graphic Design', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80' },
              { title: 'Boost Your Freelance Career with a Professional Webflow Portfolio', date: 'August 28, 2025', category: 'Branding Design', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80' },
              { title: '5 Key Features Every Modern Portfolio Template Should Have', date: 'August 28, 2025', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80' }
            ].map((post, i) => (
              <motion.div key={i} className="group cursor-pointer" {...getRevealProps(i * 0.08)}>
                <div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden mb-6" data-parallax-section>
                  <img src={post.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 will-change-transform" data-parallax-image />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{post.category}</span>
                  <div className="w-1 h-1 bg-gray-300 rounded-full" />
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <h4 className="text-xl font-bold leading-tight group-hover:text-[#C5FF00] transition-colors">{post.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
