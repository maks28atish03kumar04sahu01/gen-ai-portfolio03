import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Carousel } from '@/components/Carousel';
import { ProjectCard } from '@/components/ProjectCard';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { FadeIn } from '@/components/FadeIn';
import { ArrowRight, Download, Play } from 'lucide-react';

import heroImage from '@/assets/hero-portrait.jpg';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const featuredProjects = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    tagline: 'Full-stack shopping experience with real-time inventory',
    role: 'Lead Developer',
    image: project1,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
  },
  {
    id: 'mobile-banking',
    title: 'Mobile Banking App',
    tagline: 'Secure and intuitive financial management',
    role: 'Frontend Lead',
    image: project2,
    technologies: ['React Native', 'TypeScript', 'GraphQL', 'AWS'],
  },
  {
    id: 'ai-dashboard',
    title: 'AI Analytics Dashboard',
    tagline: 'Machine learning insights visualization',
    role: 'Full Stack',
    image: project3,
    technologies: ['Next.js', 'Python', 'TensorFlow', 'D3.js'],
  },
];

const stats = [
  { label: 'Years Experience', value: 8, suffix: '+' },
  { label: 'Happy Clients', value: 120, suffix: '+' },
  { label: 'Projects Delivered', value: 85, suffix: '' },
  { label: 'Articles Written', value: 42, suffix: '' },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-dark" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 bg-dots-pattern opacity-30" />
        </div>

        <div className="container mx-auto px-6 py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8">
              <FadeIn delay={0}>
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                  Available for new projects
                </span>
              </FadeIn>

              <FadeIn delay={100}>
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                  Creative
                  <span className="text-gradient-primary block">Developer</span>
                  & Designer
                </h1>
              </FadeIn>

              <FadeIn delay={200}>
                <p className="text-xl text-muted-foreground max-w-lg">
                  I craft digital experiences that blend stunning visuals with seamless functionality. 
                  Let's build something extraordinary together.
                </p>
              </FadeIn>

              <FadeIn delay={300}>
                <div className="flex flex-wrap gap-4">
                  <Button variant="hero" size="xl" asChild>
                    <Link to="/projects" className="gap-3">
                      <Play className="w-5 h-5 fill-current" />
                      View Projects
                    </Link>
                  </Button>
                  <Button variant="hero-outline" size="xl" asChild>
                    <a href="#" className="gap-3">
                      <Download className="w-5 h-5" />
                      Download CV
                    </a>
                  </Button>
                </div>
              </FadeIn>
            </div>

            {/* Right: Hero Image */}
            <FadeIn delay={400} direction="left" className="relative">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl opacity-60" />
                
                {/* Image container */}
                <div className="relative rounded-2xl overflow-hidden border border-border/50">
                  <img
                    src={heroImage}
                    alt="Creative Developer Portrait"
                    className="w-full h-auto object-cover"
                  />
                  {/* Cinematic overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 glass rounded-xl p-4 shadow-elevated animate-fade-up">
                  <p className="text-sm text-muted-foreground">Currently working at</p>
                  <p className="font-display font-semibold text-lg">Tech Company</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-muted-foreground text-sm">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-muted-foreground rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border bg-card/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 100} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient-primary">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <FadeIn className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Featured Projects
              </h2>
              <p className="text-muted-foreground mt-2">
                A selection of my recent work
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link to="/projects" className="gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </FadeIn>

          <Carousel>
            {featuredProjects.map((project, index) => (
              <div key={project.id} style={{ animationDelay: `${index * 100}ms` }}>
                <ProjectCard {...project} featured />
              </div>
            ))}
          </Carousel>

          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild>
              <Link to="/projects" className="gap-2">
                View All Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Let's Create Something
              <span className="text-gradient-accent"> Amazing</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Have a project in mind? I'd love to hear about it. Let's discuss how we can work together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">Start a Project</Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
