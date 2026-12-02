import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const undici = require('undici');
undici.setGlobalDispatcher(new undici.ProxyAgent('http://hatch-egress-proxy:3128'));
const sdkPath = require.resolve('@makedotfun/sdk');
const { createClient, signerFromKeypairBytes } = await import(sdkPath);
import { readFileSync } from 'fs';

const credentials = JSON.parse(readFileSync('/home/hatch/.makefun/credentials-kilo', 'utf-8'));
const client = createClient({ apiKey: credentials.keys['https://make.fun'].key });

const walletBytes = new Uint8Array(JSON.parse(readFileSync('/home/hatch/workspace/makefun/kilo-account/wallet.json', 'utf-8')));
const signer = await signerFromKeypairBytes(walletBytes);

const slug = 'u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3';
const commitSha = '61a7ea227825a1a016b6e005eeeec5bb62943e60';
const repoUrl = 'https://github.com/kilo/washing-entry-r3';

try {
  const result = await client.entries.submit({
    competition: slug,
    commitSha,
    repoUrl,
    signer,
  });
  console.log('SUCCESS:', JSON.stringify(result, null, 2).slice(0, 3000));
} catch (e) {
  console.log('ERROR:', e.message.slice(0, 1000));
  if (e.issues) console.log('ISSUES:', JSON.stringify(e.issues).slice(0, 1000));
  if (e.retryAfter) console.log('RETRY AFTER:', e.retryAfter);
  if (e.cause) console.log('CAUSE:', e.cause.message.slice(0, 1000));
}
