import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { ProjectCard } from '@/components/ProjectCard';
import { Carousel } from '@/components/Carousel';
import { Grid, LayoutGrid, Play } from 'lucide-react';

import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const projects = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    tagline: 'Full-stack shopping experience with real-time inventory',
    role: 'Lead Developer',
    image: project1,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    featured: true,
  },
  {
    id: 'mobile-banking',
    title: 'Mobile Banking App',
    tagline: 'Secure and intuitive financial management',
    role: 'Frontend Lead',
    image: project2,
    technologies: ['React Native', 'TypeScript', 'GraphQL', 'AWS'],
    featured: true,
  },
  {
    id: 'ai-dashboard',
    title: 'AI Analytics Dashboard',
    tagline: 'Machine learning insights visualization',
    role: 'Full Stack',
    image: project3,
    technologies: ['Next.js', 'Python', 'TensorFlow', 'D3.js'],
    featured: true,
  },
  {
    id: 'social-platform',
    title: 'Social Media Platform',
    tagline: 'Community-driven content sharing',
    role: 'Backend Lead',
    image: project1,
    technologies: ['Vue.js', 'Django', 'MongoDB', 'WebSocket'],
    featured: false,
  },
  {
    id: 'health-tracker',
    title: 'Health & Fitness Tracker',
    tagline: 'Personal wellness companion app',
    role: 'Full Stack',
    image: project2,
    technologies: ['Flutter', 'Firebase', 'HealthKit', 'Charts'],
    featured: false,
  },
  {
    id: 'design-system',
    title: 'Enterprise Design System',
    tagline: 'Scalable component library for 50+ products',
    role: 'Lead Designer',
    image: project3,
    technologies: ['React', 'Storybook', 'Figma', 'TypeScript'],
    featured: false,
  },
];

type ViewMode = 'covers' | 'grid';

export default function Projects() {
  const [viewMode, setViewMode] = useState<ViewMode>('covers');
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <Badge variant="outline" className="mb-4">Portfolio</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold max-w-4xl">
              Projects that make an
              <span className="text-gradient-primary"> impact</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
              A curated collection of my work, showcasing end-to-end product development 
              from concept to launch.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* View Toggle */}
      <section className="py-8 border-y border-border bg-card/30">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-display font-semibold">Featured Work</h2>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'covers' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('covers')}
              >
                <Play className="w-4 h-4 mr-2" />
                Covers
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4 mr-2" />
                Grid
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects - Covers View (Spotify-style) */}
      {viewMode === 'covers' && (
        <section className="py-16">
          <div className="container mx-auto px-6">
            <Carousel>
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} {...project} featured />
              ))}
            </Carousel>
          </div>
        </section>
      )}

      {/* Featured Projects - Grid View */}
      {viewMode === 'grid' && (
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <FadeIn key={project.id} delay={index * 100}>
                  <ProjectCard {...project} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-2xl font-display font-bold mb-8">All Projects</h2>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <FadeIn key={project.id} delay={index * 50}>
                <ProjectCard {...project} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-display font-bold mb-4">
              Have a project in mind?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's discuss how we can bring your ideas to life.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Start a Conversation</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
