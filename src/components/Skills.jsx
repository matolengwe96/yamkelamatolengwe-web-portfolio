function Skills({ skillsByCategory }) {
	return (
		<section id="skills" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Technical Toolkit</p>
				<h2>Skills Across Data, AI, and Software Engineering</h2>
			</div>

			<p className="section-intro">
				Built to support scalable data products, intelligent systems, and production-grade software delivery.
			</p>

			<div className="skills-grid">
				{skillsByCategory.map((group) => (
					<article key={group.category} className="card skill-card">
						<h3>{group.category}</h3>
						<ul className="tag-list" aria-label={`${group.category} skills`}>
							{group.skills.map((skill) => (
								<li key={skill} className="tag">
									{skill}
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	);
}

export default Skills;
