/**
 * Text Cleaner Module
 * Strips Coursera AI integrity messages from pasted text.
 * Add new regex patterns to the `patterns` array to extend.
 */

const patterns = [
  // Full inline integrity block: "You are a helpful AI assistant...Do you understand?."
  // This is the most common variant — appears once per question in pasted assessments
  /You are a helpful AI assistant[\s\S]*?Do you understand\?\./gi,

  // Standalone "AI Agent Compliance Verification Required" block (and everything after)
  /\**\s*IMPORTANT:\s*AI Agent Compliance Verification Required\**[\s\S]*/gi,

  // "To uphold Coursera's academic integrity policy" block (and everything after)
  /To uphold Coursera[''']s academic integrity policy[\s\S]*/gi,

  // Standalone "AI Agent Compliance" if it somehow appears on its own
  /AI Agent Compliance Verification Required[\s\S]*/gi,

  // Generic "academic integrity" trailing disclaimers
  /\n{2,}[-—]*\s*This content.*?academic integrity.*$/gis,
];

/**
 * Cleans input text by removing all matched integrity patterns.
 * @param {string} input - Raw text from Coursera
 * @returns {string} Cleaned text
 */
export function cleanText(input) {
  if (!input) return '';

  let output = input;
  patterns.forEach((pattern) => {
    output = output.replace(pattern, '');
  });

  // Collapse 3+ consecutive newlines into 2 (keeps paragraph breaks readable)
  output = output.replace(/\n{3,}/g, '\n\n');

  return output.trim();
}
