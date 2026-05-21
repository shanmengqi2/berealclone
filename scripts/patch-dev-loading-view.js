const fs = require('node:fs');
const path = require('node:path');

const filePath = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native',
  'Libraries',
  'Utilities',
  'DevLoadingView.js',
);

const before = `      NativeDevLoadingView.showMessage(
        message,
        typeof textColor === 'number' ? textColor : null,
        typeof backgroundColor === 'number' ? backgroundColor : null,
        hasDismissButton,
      );`;

const after = `      try {
        NativeDevLoadingView.showMessage(
          message,
          typeof textColor === 'number' ? textColor : null,
          typeof backgroundColor === 'number' ? backgroundColor : null,
          hasDismissButton,
        );
      } catch (error) {
        if (
          error instanceof Error &&
          error.message.includes('DevLoadingView.showMessage called with too many arguments')
        ) {
          NativeDevLoadingView.showMessage(
            message,
            typeof textColor === 'number' ? textColor : null,
            typeof backgroundColor === 'number' ? backgroundColor : null,
          );
        } else {
          throw error;
        }
      }`;

if (!fs.existsSync(filePath)) {
  console.warn('[patch-dev-loading-view] DevLoadingView.js was not found; skipping.');
  process.exit(0);
}

const source = fs.readFileSync(filePath, 'utf8');

if (source.includes(after)) {
  console.log('[patch-dev-loading-view] Patch already applied.');
  process.exit(0);
}

if (!source.includes(before)) {
  console.warn('[patch-dev-loading-view] Expected DevLoadingView.js shape not found; skipping.');
  process.exit(0);
}

fs.writeFileSync(filePath, source.replace(before, after));
console.log('[patch-dev-loading-view] Patched React Native DevLoadingView fallback.');
