function Blog({ blogPosts }) {
	return (
		<section id="insights" className="section reveal">
			<div className="section-heading">
				<p className="eyebrow">Insights</p>
				<h2>Blog Coming Soon</h2>
			</div>

			<p className="section-intro">
				Thought pieces on data engineering, AI systems, and practical lessons from production projects will be published here soon.
			</p>

			<div className="blog-grid">
				{blogPosts.map((post) => (
					<article key={post.title} className="card blog-card">
						<h3>{post.title}</h3>
						<p>{post.excerpt}</p>
						<span className="coming-soon-pill">Coming Soon</span>
					</article>
				))}
			</div>
		</section>
	);
}

export default Blog;
