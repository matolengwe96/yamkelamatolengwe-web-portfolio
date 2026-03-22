import { ArrowRight, BarChart3, Download, Github, Linkedin } from "lucide-react";

function Hero({ personalInfo, professionalSummary, heroStrengths, heroClosing, socialLinks }) {
	const iconByLabel = {
		LinkedIn: Linkedin,
		GitHub: Github,
		Tableau: BarChart3,
	};

	return (
		<section id="home" className="section section-hero reveal">
			<div className="hero-grid">
				<div className="hero-content">
					<p className="eyebrow">Available for Data & AI Roles</p>
					<h1>{personalInfo.name}</h1>
					<p className="hero-role">{personalInfo.title}</p>
					<p className="hero-summary">{professionalSummary}</p>

					<ul className="hero-strength-list" aria-label="Core strengths">
						{heroStrengths.map((strength) => (
							<li key={strength}>{strength}</li>
						))}
					</ul>

					<p className="hero-closing">{heroClosing}</p>

					<div className="hero-cta-row">
						<a className="btn btn-primary" href="#projects" title="View project portfolio">
							View Projects <ArrowRight size={16} aria-hidden="true" />
						</a>
						<a className="btn btn-secondary" href="#contact" title="Jump to contact section">
							Contact Me
						</a>
						<a
							className="btn btn-ghost"
							href={personalInfo.resumeUrl}
							title="Download resume PDF"
							download
						>
							Download Resume <Download size={16} aria-hidden="true" />
						</a>
					</div>

					<ul className="social-list" aria-label="Professional links">
						{socialLinks.map((social) => {
							const Icon = iconByLabel[social.label] ?? ArrowRight;
							return (
								<li key={social.label}>
									<a
										href={social.href}
										target="_blank"
										rel="noreferrer"
										title={`Open ${social.label} profile`}
									>
										<Icon size={16} aria-hidden="true" /> {social.label}
									</a>
								</li>
							);
						})}
					</ul>
				</div>

				<aside className="hero-card" aria-label="Profile overview">
					<div className="avatar" aria-label="Yamkela Matolengwe profile image">
						<img
							src={personalInfo.profileImage}
							alt="Yamkela Matolengwe"
							onError={(event) => {
								event.currentTarget.onerror = null;
								event.currentTarget.src = personalInfo.fallbackProfileImage;
							}}
						/>
					</div>
					<h2>{personalInfo.title}</h2>
					<p>{personalInfo.location}</p>
					<p>
						<a href={`mailto:${personalInfo.email}`} title="Send email to Yamkela Matolengwe">
							{personalInfo.email}
						</a>
					</p>
					<p>
						<a href={`tel:${personalInfo.phone.split("/")[0].trim()}`} title="Call Yamkela Matolengwe">
							{personalInfo.phone}
						</a>
					</p>
				</aside>
			</div>
		</section>
	);
}

export default Hero;
