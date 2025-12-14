import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Carousel } from '@/components/Carousel';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Play, 
  Pause,
  ChevronRight,
  Target,
  Lightbulb,
  TrendingUp,
  Calendar,
  Users,
  Clock
} from 'lucide-react';
import { useState, useEffect } from 'react';

import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

// Extended project data with case study details
const projectsData = {
  'ecommerce-platform': {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    tagline: 'Full-stack shopping experience with real-time inventory',
    role: 'Lead Developer',
    heroImage: project1,
    gallery: [project1, project2, project3],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker', 'AWS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    duration: '6 months',
    team: '5 developers',
    year: '2024',
    challenge: {
      title: 'The Challenge',
      description: 'The client needed a scalable e-commerce platform capable of handling thousands of concurrent users while maintaining real-time inventory accuracy across multiple warehouses.',
      points: [
        'Legacy system couldn\'t handle peak traffic during sales events',
        'Inventory sync delays caused overselling issues',
        'Poor mobile experience leading to 60% cart abandonment',
        'Complex checkout flow with high friction',
      ],
    },
    solution: {
      title: 'The Solution',
      description: 'We designed and built a modern, microservices-based architecture with real-time inventory management and a mobile-first approach.',
      points: [
        'Implemented Redis-based caching for sub-100ms response times',
        'Built WebSocket-powered real-time inventory updates',
        'Redesigned checkout to a 3-step streamlined process',
        'Created a Progressive Web App for native-like mobile experience',
      ],
    },
    impact: {
      title: 'The Impact',
      metrics: [
        { label: 'Revenue Increase', value: 150, suffix: '%' },
        { label: 'Cart Abandonment Drop', value: 45, suffix: '%' },
        { label: 'Page Load Time', value: 0.8, suffix: 's', decimals: 1 },
        { label: 'Customer Satisfaction', value: 98, suffix: '%' },
      ],
      testimonial: {
        quote: 'This platform transformed our business. We\'ve seen record-breaking sales and our customers love the new experience.',
        author: 'Sarah Chen',
        role: 'CEO, TechRetail Inc.',
      },
    },
    timeline: [
      { phase: 'Discovery & Planning', duration: '3 weeks', description: 'Requirements gathering, user research, and architecture design' },
      { phase: 'Design & Prototyping', duration: '4 weeks', description: 'UI/UX design, component library, and interactive prototypes' },
      { phase: 'Core Development', duration: '12 weeks', description: 'Backend APIs, database, frontend implementation' },
      { phase: 'Integration & Testing', duration: '4 weeks', description: 'Payment integration, inventory sync, QA testing' },
      { phase: 'Launch & Optimization', duration: '2 weeks', description: 'Staged rollout, monitoring, and performance tuning' },
    ],
  },
  'mobile-banking': {
    id: 'mobile-banking',
    title: 'Mobile Banking App',
    tagline: 'Secure and intuitive financial management',
    role: 'Frontend Lead',
    heroImage: project2,
    gallery: [project2, project1, project3],
    technologies: ['React Native', 'TypeScript', 'GraphQL', 'AWS', 'Biometric Auth', 'Plaid'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    duration: '8 months',
    team: '8 developers',
    year: '2024',
    challenge: {
      title: 'The Challenge',
      description: 'The bank needed a secure, user-friendly mobile app that could compete with fintech startups while maintaining strict regulatory compliance.',
      points: [
        'Outdated mobile experience losing customers to competitors',
        'Complex security requirements for financial transactions',
        'Need for real-time transaction notifications',
        'Accessibility requirements for diverse user base',
      ],
    },
    solution: {
      title: 'The Solution',
      description: 'We created a beautiful, secure banking app with biometric authentication and real-time features.',
      points: [
        'Implemented biometric authentication with fallback options',
        'Built real-time push notifications for transactions',
        'Designed an accessible UI meeting WCAG 2.1 AAA standards',
        'Created intuitive money management tools and insights',
      ],
    },
    impact: {
      title: 'The Impact',
      metrics: [
        { label: 'App Store Rating', value: 4.8, suffix: '★', decimals: 1 },
        { label: 'Active Users', value: 500, suffix: 'K+' },
        { label: 'Transaction Volume', value: 2, suffix: 'M/day' },
        { label: 'Support Tickets', value: -60, suffix: '%' },
      ],
      testimonial: {
        quote: 'The new app has completely changed how our customers interact with their finances. It\'s our highest-rated digital product.',
        author: 'Michael Torres',
        role: 'CTO, SecureBank',
      },
    },
    timeline: [
      { phase: 'Security Planning', duration: '4 weeks', description: 'Security audit, compliance review, architecture' },
      { phase: 'UX Research', duration: '3 weeks', description: 'User interviews, competitive analysis, personas' },
      { phase: 'Design System', duration: '5 weeks', description: 'Component library, accessibility, animations' },
      { phase: 'Development', duration: '16 weeks', description: 'Core features, API integration, testing' },
      { phase: 'Security Testing', duration: '4 weeks', description: 'Penetration testing, compliance certification' },
    ],
  },
  'ai-dashboard': {
    id: 'ai-dashboard',
    title: 'AI Analytics Dashboard',
    tagline: 'Machine learning insights visualization',
    role: 'Full Stack',
    heroImage: project3,
    gallery: [project3, project1, project2],
    technologies: ['Next.js', 'Python', 'TensorFlow', 'D3.js', 'FastAPI', 'Docker'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    duration: '5 months',
    team: '4 developers',
    year: '2023',
    challenge: {
      title: 'The Challenge',
      description: 'Data scientists needed a way to visualize and share ML model insights with non-technical stakeholders.',
      points: [
        'Complex data required simplified visualization',
        'Real-time model performance monitoring needed',
        'Collaboration between technical and business teams',
        'Integration with existing data pipelines',
      ],
    },
    solution: {
      title: 'The Solution',
      description: 'We built an intuitive dashboard that translates complex ML metrics into actionable business insights.',
      points: [
        'Created interactive D3.js visualizations for model metrics',
        'Built real-time monitoring with WebSocket updates',
        'Designed role-based views for different stakeholders',
        'Implemented automated reporting and alerts',
      ],
    },
    impact: {
      title: 'The Impact',
      metrics: [
        { label: 'Decision Speed', value: 3, suffix: 'x faster' },
        { label: 'Report Generation', value: -80, suffix: '%' },
        { label: 'Model Accuracy', value: 15, suffix: '% ↑' },
        { label: 'Team Productivity', value: 40, suffix: '%' },
      ],
      testimonial: {
        quote: 'This dashboard democratized our ML insights. Now everyone can understand and act on our data.',
        author: 'Dr. Emily Watson',
        role: 'Head of Data Science, TechCorp',
      },
    },
    timeline: [
      { phase: 'Requirements', duration: '2 weeks', description: 'Stakeholder interviews, data mapping' },
      { phase: 'Data Architecture', duration: '3 weeks', description: 'API design, data pipeline integration' },
      { phase: 'Visualization Design', duration: '4 weeks', description: 'Chart design, interaction patterns' },
      { phase: 'Implementation', duration: '10 weeks', description: 'Frontend, backend, ML integration' },
      { phase: 'Deployment', duration: '2 weeks', description: 'Cloud setup, monitoring, documentation' },
    ],
  },
};

// Fallback for projects without detailed data
const defaultProject = {
  challenge: {
    title: 'The Challenge',
    description: 'Details coming soon.',
    points: [],
  },
  solution: {
    title: 'The Solution',
    description: 'Details coming soon.',
    points: [],
  },
  impact: {
    title: 'The Impact',
    metrics: [],
    testimonial: null,
  },
  timeline: [],
};

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const project = projectsData[projectId as keyof typeof projectsData];
  
  // Gallery autoplay
  useEffect(() => {
    if (!isPlaying || !project) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === project.gallery.length - 1 ? 0 : prev + 1
      );
    }, 2000);
    
    return () => clearInterval(interval);
  }, [isPlaying, project]);
  
  if (!project) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Project Not Found</h1>
          <Button asChild>
            <Link to="/projects">Back to Projects</Link>
          </Button>
        </div>
      </main>
    );
  }

  const data = { ...defaultProject, ...project };

  return (
    <main className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>
        
        <div className="relative h-full container mx-auto px-6 flex flex-col justify-end pb-16">
          <FadeIn>
            <Link 
              to="/projects" 
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
            
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              {project.role}
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4">
              {project.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-8">
              {project.tagline}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  View Live
                </a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5 mr-2" />
                  Source Code
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Project Meta */}
      <section className="py-8 border-b border-border bg-card/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-8 justify-center md:justify-start">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{project.year}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{project.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{project.team}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery with Play Tour */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold">Project Gallery</h2>
              <Button 
                variant="outline" 
                onClick={() => setIsPlaying(!isPlaying)}
                className="gap-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause Tour
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Play Tour
                  </>
                )}
              </Button>
            </div>
          </FadeIn>
          
          {/* Main Image */}
          <FadeIn delay={100}>
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 group">
              <img 
                src={project.gallery[currentImageIndex]} 
                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-radial from-transparent to-background/20 pointer-events-none" />
              
              {/* Progress indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {project.gallery.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex 
                        ? 'w-8 bg-primary' 
                        : 'bg-foreground/30 hover:bg-foreground/50'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </FadeIn>
          
          {/* Thumbnail Strip */}
          <div className="flex gap-4 overflow-x-auto pb-4">
            {project.gallery.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`relative flex-shrink-0 w-32 aspect-video rounded-lg overflow-hidden transition-all ${
                  index === currentImageIndex 
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' 
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img 
                  src={img} 
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 bg-card/30 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-destructive" />
                </div>
                <h2 className="text-3xl font-display font-bold">{data.challenge.title}</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8">
                {data.challenge.description}
              </p>
            </FadeIn>
            
            <FadeIn delay={200}>
              <ul className="space-y-4">
                {data.challenge.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 rounded-xl bg-background/50 border border-border">
                    <ChevronRight className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-bold">{data.solution.title}</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8">
                {data.solution.description}
              </p>
            </FadeIn>
            
            <FadeIn delay={200} className="lg:order-1">
              <ul className="space-y-4">
                {data.solution.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                    <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-accent/5 border-y border-border">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="flex items-center gap-3 mb-12 justify-center">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-3xl font-display font-bold">{data.impact.title}</h2>
            </div>
          </FadeIn>
          
          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {data.impact.metrics.map((metric, index) => (
              <FadeIn key={index} delay={index * 100}>
                <div className="text-center p-6 rounded-2xl bg-background/50 border border-border">
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-2">
                    <AnimatedCounter 
                      target={Math.abs(metric.value)} 
                      prefix={metric.value < 0 ? '-' : ''}
                      suffix={metric.suffix} 
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
          
          {/* Testimonial */}
          {data.impact.testimonial && (
            <FadeIn delay={400}>
              <div className="max-w-3xl mx-auto text-center p-8 rounded-2xl bg-background border border-border">
                <blockquote className="text-xl md:text-2xl font-display italic mb-6">
                  "{data.impact.testimonial.quote}"
                </blockquote>
                <div className="text-muted-foreground">
                  <span className="font-semibold text-foreground">{data.impact.testimonial.author}</span>
                  <span className="mx-2">•</span>
                  <span>{data.impact.testimonial.role}</span>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-2xl font-display font-bold mb-8 text-center">Tech Stack</h2>
          </FadeIn>
          
          <div className="flex flex-wrap justify-center gap-3">
            {project.technologies.map((tech, index) => (
              <FadeIn key={tech} delay={index * 50}>
                <Badge 
                  variant="secondary" 
                  className="text-base px-4 py-2 bg-card hover:bg-primary/10 transition-colors cursor-default"
                >
                  {tech}
                </Badge>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      {data.timeline.length > 0 && (
        <section className="py-16 bg-card/30 border-t border-border">
          <div className="container mx-auto px-6">
            <FadeIn>
              <h2 className="text-2xl font-display font-bold mb-12 text-center">Project Timeline</h2>
            </FadeIn>
            
            <div className="relative max-w-4xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
              
              {data.timeline.map((phase, index) => (
                <FadeIn key={index} delay={index * 100}>
                  <div className={`relative flex items-start gap-8 mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-6 ring-4 ring-background" />
                    
                    {/* Content */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                    }`}>
                      <div className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors">
                        <Badge variant="outline" className="mb-2">{phase.duration}</Badge>
                        <h3 className="text-lg font-display font-semibold mb-2">{phase.phase}</h3>
                        <p className="text-sm text-muted-foreground">{phase.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">
                <ArrowLeft className="w-5 h-5 mr-2" />
                All Projects
              </Link>
            </Button>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Start Your Project
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}