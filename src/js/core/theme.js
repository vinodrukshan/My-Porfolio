/**
 * Applies editable branding colors from centralized portfolio data onto :root CSS variables.
 */

export function applyPortfolioTheme(data) {
  if (!data?.branding) return;
  const b = data.branding;
  const root = document.documentElement;
  if (b.bgColor) root.style.setProperty('--bg-primary', b.bgColor);
  if (b.secondaryColor) root.style.setProperty('--bg-secondary', b.secondaryColor);
  if (b.accentColor) root.style.setProperty('--accent-primary', b.accentColor);
  if (b.secondaryAccentColor) root.style.setProperty('--accent-secondary', b.secondaryAccentColor);
  if (b.primaryTextColor) root.style.setProperty('--text-primary', b.primaryTextColor);
  if (b.secondaryTextColor) root.style.setProperty('--text-secondary', b.secondaryTextColor);
}
