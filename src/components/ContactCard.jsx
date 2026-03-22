import { BarChart3, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

function ContactCard({ personalInfo, socialLinks }) {
	return (
		<section id="contact" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Contact</p>
				<h2>Let&apos;s Build Something Valuable</h2>
			</div>

			<div className="contact-grid">
				<article className="card contact-details">
					<h3>Professional Contact</h3>
					<ul>
						<li>
							<Mail size={16} aria-hidden="true" />
							<a href={`mailto:${personalInfo.email}`} title="Email Yamkela Matolengwe">
								{personalInfo.email}
							</a>
						</li>
						<li>
							<Phone size={16} aria-hidden="true" />
							<a href={`tel:${personalInfo.phone.split("/")[0].trim()}`} title="Call Yamkela Matolengwe">
								{personalInfo.phone}
							</a>
						</li>
						<li>
							<MapPin size={16} aria-hidden="true" />
							<span>{personalInfo.location}</span>
						</li>
					</ul>

					<div className="social-inline" aria-label="Social profiles">
						{socialLinks.map((link) => {
							const iconMap = {
								LinkedIn: Linkedin,
								GitHub: Github,
								Tableau: BarChart3,
							};
							const Icon = iconMap[link.label] || Linkedin;
							return (
								<a key={link.label} href={link.href} target="_blank" rel="noreferrer" title={`Open ${link.label} profile`}>
									<Icon size={16} aria-hidden="true" /> {link.label}
								</a>
							);
						})}
					</div>
				</article>

				<article className="card contact-form-card" aria-label="Contact form">
					<h3>Send a Message</h3>
					<form onSubmit={(event) => event.preventDefault()}>
						<label htmlFor="name">Full Name</label>
						<input id="name" name="name" type="text" placeholder="Your name" required />

						<label htmlFor="email">Email Address</label>
						<input id="email" name="email" type="email" placeholder="you@example.com" required />

						<label htmlFor="message">Message</label>
						<textarea id="message" name="message" rows="5" placeholder="Tell me about your project or opportunity." required />

						<button type="submit" className="btn btn-primary" aria-label="Submit contact form">
							Send Message
						</button>
					</form>
				</article>
			</div>
		</section>
	);
}

export default ContactCard;
