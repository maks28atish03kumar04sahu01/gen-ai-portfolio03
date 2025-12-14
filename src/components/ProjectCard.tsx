import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Play } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  title: string;
  tagline: string;
  role: string;
  image: string;
  technologies: string[];
  featured?: boolean;
  className?: string;
}

export function ProjectCard({
  id,
  title,
  tagline,
  role,
  image,
  technologies,
  featured = false,
  className,
}: ProjectCardProps) {
  return (
    <div
      className={cn(
        'group relative rounded-xl overflow-hidden bg-card border border-border transition-all duration-500',
        'hover:border-primary/50 hover:shadow-glow',
        featured ? 'min-w-[400px] md:min-w-[500px]' : 'w-full',
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            variant="media"
            size="icon-xl"
            className="shadow-glow"
            asChild
          >
            <Link to={`/projects/${id}`}>
              <Play className="w-6 h-6 fill-current" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{tagline}</p>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {role}
          </Badge>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mt-4">
          {technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
          {technologies.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{technologies.length - 4}
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Button variant="hero" size="sm" asChild>
            <Link to={`/projects/${id}`}>View Case Study</Link>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="#" aria-label="View live site">
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="#" aria-label="View GitHub">
              <Github className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
