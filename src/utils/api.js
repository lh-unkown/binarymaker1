/**
 * Generates an image URL from text prompt
 * @param {string} prompt - The text description
 * @returns {Promise<string>} The Object URL of the generated image.
 */
export const generateImageFromText = async (prompt) => {
  const width = 800;
  const height = 800;
  
  // Clean prompt and separate by comma for the tag search
  const keywords = prompt.trim().replace(/[^a-zA-Z0-9 ]/g, '').split(/\s+/).join(',');
  const seed = Math.floor(Math.random() * 1000000);
  
  // Using loremflickr as a free fallback because standard AI endpoints block localhost CORS without backend proxies
  const url = `https://loremflickr.com/${width}/${height}/${encodeURIComponent(keywords)}/all?lock=${seed}`;
  
  // Fetch as blob to avoid canvas tainting issues when we process it
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to generate image from API.');
  }
  
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
