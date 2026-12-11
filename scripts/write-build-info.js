// Saves the commit ID in the build. The Deploy job reads it back from the
// live site to prove that this exact commit is online.
import { writeFileSync } from 'node:fs';

const info = {
  commit: process.env.GITHUB_SHA ?? 'local',
  builtAt: new Date().toISOString(),
};
writeFileSync('dist/version.json', JSON.stringify(info, null, 2) + '\n');
console.log('dist/version.json:', info);
