import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, GraduationCap, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../../constants/content';

function ProjectCard({ project, index, duplicate = false }) {
  return (
    <article className="project-card" aria-hidden={duplicate || undefined}>
      <div className={`project-preview${project.previewType === 'website' ? ' project-preview-website' : ''}`}>
        {project.imgSrc ? (
          <img src={project.imgSrc} alt={project.title + ' preview'} loading="lazy" />
        ) : (
          <div className="project-identity" aria-hidden="true">
            <GraduationCap size={36} strokeWidth={1.5} />
            <strong>GECPL ERP</strong>
            <span>Campus management</span>
          </div>
        )}
      </div>
      <div className="project-body">
        <div className="project-meta">
          <p className="project-kind">{project.isProfessional ? 'Professional project' : 'Personal project'}</p>
          <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.desc}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        {project.projectUrl && (
          <a className="project-link" href={project.projectUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>
            View Project <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectCarousel({ projects }) {
  const track = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const cycleWidth = useCallback(() => {
    const element = track.current;
    const first = element?.children[0];
    const repeat = element?.children[projects.length];
    return first && repeat ? repeat.offsetLeft - first.offsetLeft : 0;
  }, [projects.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (track.current) observer.observe(track.current);
    return () => {
      media.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  const move = useCallback((direction) => {
    const element = track.current;
    if (!element || element.children.length < 2) return;
    const width = cycleWidth();
    if (!width) return;
    const step = element.children[1].offsetLeft - element.children[0].offsetLeft;
    if (element.scrollLeft >= width - 1) element.scrollLeft %= width;
    if (direction < 0 && element.scrollLeft < step) element.scrollLeft += width;
    const position = direction > 0
      ? Math.floor((element.scrollLeft + 2) / step) + 1
      : Math.ceil((element.scrollLeft - 2) / step) - 1;
    element.scrollTo({ left: Math.max(0, position * step), behavior: reducedMotion ? 'instant' : 'smooth' });
  }, [cycleWidth, reducedMotion]);

  useEffect(() => {
    if (!visible || hovered || focused || paused || reducedMotion) return;
    const element = track.current;
    if (!element) return;
    let frame;
    let previousTime;
    let position = element.scrollLeft;
    const animate = (time) => {
      const width = cycleWidth();
      if (previousTime !== undefined && width > 0) {
        position = (position + Math.min(time - previousTime, 50) * 0.025) % width;
        element.scrollLeft = position;
      }
      previousTime = time;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, hovered, focused, paused, reducedMotion, cycleWidth]);

  return (
    <div className="project-carousel" data-reveal role="region" aria-roledescription="carousel" aria-label="Featured projects"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="carousel-controls">
        {!reducedMotion && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume automatic scrolling' : 'Pause automatic scrolling'}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
        <button type="button" onClick={() => move(-1)} aria-label="Previous projects"><ArrowLeft size={18} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next projects"><ArrowRight size={18} /></button>
      </div>
      <div className="project-track" ref={track} tabIndex={0} aria-label="Project cards"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        {[...projects, ...projects].map((project, index) => (
          <ProjectCard key={`${project.title}-${index}`} project={project}
            index={index % projects.length} duplicate={index >= projects.length} />
        ))}
      </div>
    </div>
  );
}

export default function Projects({ items, title, sectionId = 'projects', featured = false }) {
  const { projects } = content;
  const featuredProjects = projects.items.filter((project) => project.isProfessional);

  return (
    <section id={sectionId} className="portfolio-section projects-section">
      <div className="section-heading" data-reveal>
        <p className="eyebrow"><span className="eyebrow-line" /> Selected work</p>
        <h2>{title || (featured ? 'Featured Projects' : projects.title)}</h2>
        {!title && <p>{projects.subtitle}</p>}
      </div>
      {featured ? <ProjectCarousel projects={featuredProjects} /> : (
        <div className="project-grid" data-reveal data-reveal-stagger>
          {(items || projects.items).map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>
      )}
      {featured && (
        <div className="projects-more">
          <Link to="/projects" className="projects-more-link">
            View all projects <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
