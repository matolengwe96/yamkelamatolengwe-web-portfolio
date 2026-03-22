import { ExternalLink, Github } from "lucide-react";

function Projects({ projects }) {
	return (
		<section id="projects" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Selected Work</p>
				<h2>Projects Built for Real Impact</h2>
			</div>

			<div className="projects-grid">
				{projects.map((project) => (
					<article key={project.title} className="card project-card">
						<h3>{project.title}</h3>
						<p>{project.description}</p>
						<ul className="tag-list" aria-label={`${project.title} technologies`}>
							{project.techTags.map((tag) => (
								<li key={tag} className="tag">
									{tag}
								</li>
							))}
						</ul>

						<ul className="project-highlights">
							{project.outcomes.map((outcome) => (
								<li key={outcome}>{outcome}</li>
							))}
						</ul>

						<div className="project-actions">
							{project.githubUrl ? (
								<a
									href={project.githubUrl}
									target="_blank"
									rel="noreferrer"
									className="btn btn-secondary"
									title={`Open GitHub repository for ${project.title}`}
								>
									<Github size={16} aria-hidden="true" /> GitHub
								</a>
							) : (
								<button className="btn btn-secondary is-disabled" disabled type="button" aria-label="GitHub link unavailable">
									<Github size={16} aria-hidden="true" /> GitHub
								</button>
							)}

							{project.demoUrl ? (
								<a
									href={project.demoUrl}
									target="_blank"
									rel="noreferrer"
									className="btn btn-ghost"
									title={`Open demo for ${project.title}`}
								>
									<ExternalLink size={16} aria-hidden="true" /> Demo
								</a>
							) : (
								<button className="btn btn-ghost is-disabled" disabled type="button" aria-label="Demo link unavailable">
									<ExternalLink size={16} aria-hidden="true" /> Demo
								</button>
							)}
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default Projects;
