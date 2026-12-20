import { normalizeCard } from '../domain/cards.js';
export const HEADER = ['key','category','flashcard','description','ReviewFlag'];
const LEGACY = ['category','flashcard','description','ReviewFlag'];
export function parseCsv(text) {
  const source = String(text).replace(/^\uFEFF/, '');
  const rows=[]; let row=[], field='', quoted=false, closed=false;
  for(let i=0;i<source.length;i++) { const ch=source[i];
    if(quoted) { if(ch==='"' && source[i+1]==='"'){field+='"';i++;} else if(ch==='"'){quoted=false;closed=true;} else field+=ch; continue; }
    if(closed && ch!==',' && ch!=='\r' && ch!=='\n' && ch!==' ' && ch!=='\t') throw new Error('CSV parsing error: Unexpected character after closing quote (check quotes and line breaks).');
    if(ch==='"') { if(field.length) throw new Error('CSV parsing error: Quote inside an unquoted field (check quotes and line breaks).'); quoted=true; }
    else if(ch===','){row.push(field);field='';closed=false;}
    else if(ch==='\r'||ch==='\n'){if(ch==='\r'&&source[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';closed=false;}
    else if(!closed || (ch!==' '&&ch!=='\t')) field+=ch;
  }
  if(quoted) throw new Error('CSV parsing error: Unclosed quoted field (check quotes and line breaks).');
  if(field.length || row.length) { row.push(field); rows.push(row); }
  while(rows.length && rows.at(-1).every(v=>v==='')) rows.pop();
  if(!rows.length) throw new Error('CSV is empty.');
  const header=rows.shift().map(v=>v.trim()); const current=header.join(',')===HEADER.join(','); const legacy=header.join(',')===LEGACY.join(',');
  if(!current&&!legacy) throw new Error('Invalid header. Expected exactly: key,category,flashcard,description,ReviewFlag (or legacy header without key).');
  const seen=new Set(); const cards=rows.map((r,index)=>{
    if(r.length!==header.length) throw new Error(`Line ${index+2}: wrong number of fields.`);
    const raw=current?{key:r[0].trim(),category:r[1].trim(),flashcard:r[2],description:r[3],reviewFlag:r[4].trim().toUpperCase()}:{key:'',category:r[0].trim(),flashcard:r[1],description:r[2],reviewFlag:r[3].trim().toUpperCase()};
    if(!raw.key&&current) throw new Error(`Line ${index+2}: empty key.`);
    if(!raw.category) throw new Error(`Line ${index+2}: missing category.`);
    if(!raw.flashcard.trim()) throw new Error(`Line ${index+2}: missing flashcard.`);
    if(raw.reviewFlag==='Y0')raw.reviewFlag='Y'; if(raw.reviewFlag==='N0')raw.reviewFlag='N';
    if(!/^[YN](?:[1-3])?$/.test(raw.reviewFlag)) throw new Error(`Line ${index+2}: ReviewFlag must be Y, N, Y1/N1, Y2/N2 or Y3/N3`);
    if(raw.key&&seen.has(raw.key.toLowerCase()))throw new Error(`Line ${index+2}: duplicate key.`); if(raw.key)seen.add(raw.key.toLowerCase());
    return normalizeCard(raw);
  });
  return cards;
}
export function encodeCsv(cards) {
  const quote=value=>{const s=String(value??'');return /[",\r\n]/.test(s)?`"${s.replaceAll('"','""')}"`:s;};
  return '\uFEFF'+[HEADER,...cards.map(c=>[c.key,c.category,c.flashcard,c.description,c.reviewFlag])].map(row=>row.map(quote).join(',')).join('\r\n');
}
