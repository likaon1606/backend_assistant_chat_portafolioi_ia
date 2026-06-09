const fs = require('fs');
const path = require('path');

const { assistantAiConfig } = require('../config/assistantAi.config');

let cachedContextText = null;

const loadMarkdownFiles = (docsDir) => {
  if (!fs.existsSync(docsDir)) {
    return [];
  }

  return fs
    .readdirSync(docsDir)
    .filter((file) => file.toLowerCase().endsWith('.md'))
    .map((file) => path.join(docsDir, file));
};

const loadStaticDocsContext = async () => {
  if (cachedContextText !== null) {
    return cachedContextText;
  }

  const docsDir = assistantAiConfig.docsDir;
  const files = loadMarkdownFiles(docsDir);
  const parts = [];

  files.forEach((filePath) => {
    const content = fs.readFileSync(filePath, 'utf8');
    parts.push(`(${path.basename(filePath)})\n${content}`);
  });

  cachedContextText = parts.join('\n\n').trim();
  return cachedContextText;
};

const resetStaticDocsContextCache = () => {
  cachedContextText = null;
};

module.exports = {
  loadStaticDocsContext,
  resetStaticDocsContextCache,
};
