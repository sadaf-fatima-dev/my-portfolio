/*
 * Portfolio configuration
 * ------------------------
 * contactEndpoint (optional)
 *   Leave as an empty string to use the built-in GitHub Issues fallback:
 *   the contact form opens a pre-filled project brief in a new GitHub tab
 *   so the visitor can review and submit it through GitHub.
 *
 *   To deliver form submissions straight to an inbox, create a form at
 *   https://formspree.io (or another endpoint that accepts JSON POSTs and
 *   returns 2xx) and paste its endpoint below, for example:
 *   contactEndpoint: "https://formspree.io/f/your-form-id"
 *
 * githubIssueUrl / githubProfileUrl
 *   Verified GitHub destinations used by the contact form and links.
 */
window.PORTFOLIO_CONFIG = {
  contactEndpoint: "",
  githubIssueUrl: "https://github.com/sadaf-fatima-dev/my-portfolio/issues/new",
  githubProfileUrl: "https://github.com/sadaf-fatima-dev"
};
