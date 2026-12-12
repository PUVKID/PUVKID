import { DefaultArtifactClient } from '@actions/artifact';
import { appendFile } from 'node:fs/promises';
import path from 'node:path';

const directory = path.join(process.env.RUNNER_TEMP, 'portfolio-pages-artifact');
const artifact = path.join(directory, 'artifact.tar');
const client = new DefaultArtifactClient();
const result = await client.uploadArtifact('github-pages', [artifact], directory, { retentionDays: 1 });
if (!Number.isSafeInteger(result.id) || result.id < 1) throw new Error('GitHub did not return an artifact ID');
await appendFile(process.env.GITHUB_OUTPUT, 'artifact-id=' + result.id + '\n');
