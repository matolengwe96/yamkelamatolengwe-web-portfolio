import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

class RootErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	render() {
		if (this.state.hasError) {
			return (
				<div style={{ padding: "2rem", color: "#e7eefc", fontFamily: "Segoe UI, sans-serif" }}>
					<h1 style={{ marginBottom: "0.75rem" }}>Something went wrong while rendering.</h1>
					<p>Refresh the page once. If the issue continues, restart the dev server and share the browser console error.</p>
				</div>
			);
		}

		return this.props.children;
	}
}

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<RootErrorBoundary>
			<App />
		</RootErrorBoundary>
	</StrictMode>
);
