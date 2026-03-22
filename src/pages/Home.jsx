import { useState } from "react";
import Blog from "../components/Blog";
import ContactCard from "../components/ContactCard";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import {
	achievements,
	blogPosts,
	educationCertifications,
	experience,
	heroClosing,
	heroStrengths,
	navigationLinks,
	personalInfo,
	professionalSummary,
	projects,
	quickLinks,
	skillsByCategory,
	socialLinks,
} from "../data/profileData";

function Home() {
	const [isNavOpen, setIsNavOpen] = useState(false);

	const closeMenu = () => setIsNavOpen(false);

	return (
		<div className="page-shell">
			<header className="site-header">
				<nav className="navbar container" aria-label="Main navigation">
					<a className="logo" href="#home" onClick={closeMenu} title="Go to homepage section">
						<span>YM</span>
						<small>Portfolio</small>
					</a>

					<button
						type="button"
						className="menu-toggle"
						onClick={() => setIsNavOpen((current) => !current)}
						aria-label="Toggle navigation menu"
						aria-expanded={isNavOpen}
						aria-controls="main-navigation"
					>
						<span />
						<span />
						<span />
					</button>

					<ul id="main-navigation" className={`nav-links ${isNavOpen ? "open" : ""}`}>
						{navigationLinks.map((item) => (
							<li key={item.label}>
								<a href={item.href} onClick={closeMenu} title={`Jump to ${item.label} section`}>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<main className="container">
				<Hero
					personalInfo={personalInfo}
					professionalSummary={professionalSummary}
					heroStrengths={heroStrengths}
					heroClosing={heroClosing}
					socialLinks={socialLinks}
				/>
				<Skills skillsByCategory={skillsByCategory} />
				<Experience experience={experience} />
				<Projects projects={projects} />
				<Education educationCertifications={educationCertifications} achievements={achievements} />
				<Blog blogPosts={blogPosts} />
				<ContactCard personalInfo={personalInfo} socialLinks={socialLinks} />
			</main>

			<footer className="site-footer">
				<div className="container footer-grid">
					<div>
						<p className="footer-brand">{personalInfo.name}</p>
						<p>{personalInfo.title}</p>
						<p>{personalInfo.location}</p>
					</div>

					<div>
						<h4>Quick Links</h4>
						<ul>
							{quickLinks.map((item) => (
								<li key={item.label}>
									<a href={item.href} title={`Go to ${item.label}`}>
										{item.label}
									</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4>Social</h4>
						<ul>
							{socialLinks.map((item) => (
								<li key={item.label}>
									<a href={item.href} target="_blank" rel="noreferrer" title={`Open ${item.label} profile`}>
										{item.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<p className="copyright">
					© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
				</p>
			</footer>
		</div>
	);
}

export default Home;
