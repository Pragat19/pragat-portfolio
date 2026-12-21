import { Link } from 'react-router-dom';
import Projects from '../components/sections/Projects';
import { content } from '../constants/content';

export default function ProjectsPage() {
  const items = content.projects.items;
  return (
    <div>
      <div className="project-page-heading">
        <Link to="/" className="project-link">← Back to portfolio</Link>
        <h1>All Projects</h1>
      </div>
      <Projects title="Professional Projects" sectionId="professional-projects" items={items.filter(p => p.isProfessional)} />
      <Projects title="Personal Projects" sectionId="personal-projects" items={items.filter(p => !p.isProfessional)} />
    </div>
  );
}
