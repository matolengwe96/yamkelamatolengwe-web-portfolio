function Experience({ experience }) {
	return (
		<section id="experience" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Career Journey</p>
				<h2>Professional Experience</h2>
			</div>

			<div className="timeline">
				{experience.map((item) => (
					<article key={`${item.role}-${item.company}`} className="card timeline-item">
						<header className="timeline-header">
							<h3>{item.role}</h3>
							<p>{item.company}</p>
							<span>{item.duration}</span>
						</header>
						<ul>
							{item.highlights.map((highlight) => (
								<li key={highlight}>{highlight}</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	);
}

export default Experience;
