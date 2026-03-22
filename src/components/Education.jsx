function Education({ educationCertifications, achievements }) {
	return (
		<section id="education" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Credentials</p>
				<h2>Education & Certifications</h2>
			</div>

			<div className="education-grid">
				{educationCertifications.map((item) => (
					<article key={`${item.title}-${item.date}`} className="card education-card">
						<h3>{item.title}</h3>
						<p>{item.issuer}</p>
						<span>{item.date}</span>
					</article>
				))}
			</div>

			<div className="card achievement-card" aria-label="Achievements">
				<h3>Achievement</h3>
				<ul>
					{achievements.map((achievement) => (
						<li key={achievement}>{achievement}</li>
					))}
				</ul>
			</div>
		</section>
	);
}

export default Education;
