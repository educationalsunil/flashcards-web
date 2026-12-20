import { describe,it,expect } from 'vitest';
import { parseCsv,encodeCsv } from '../src/data/csv.js';
describe('CSV compatibility',()=>{
 it('imports current CSV with BOM, quotes and multiline content',()=>{const input='\uFEFFkey,category,flashcard,description,ReviewFlag\r\nA-001,Science,"What is, force?","Line one\nLine two",N2';const [card]=parseCsv(input);expect(card.flashcard).toBe('What is, force?');expect(card.description).toBe('Line one\nLine two');expect(card.reviewFlag).toBe('N2');});
 it('imports legacy four-column CSV',()=>{const [card]=parseCsv('category,flashcard,description,ReviewFlag\nScience,Force,Push or pull,N');expect(card.key).toBe('');expect(card.category).toBe('Science');});
 it('rejects malformed quoting and invalid flags',()=>{expect(()=>parseCsv('key,category,flashcard,description,ReviewFlag\nA-1,Science,"broken,desc,N')).toThrow(/Unclosed quoted field/);expect(()=>parseCsv('key,category,flashcard,description,ReviewFlag\nA-1,Science,Force,,N9')).toThrow(/ReviewFlag/);});
 it('exports BOM and round-trips commas/quotes',()=>{const data=[{key:'A-001',category:'Science',flashcard:'What is "force"?',description:'Push, pull',reviewFlag:'N'}];const out=encodeCsv(data);expect(out.charCodeAt(0)).toBe(0xfeff);expect(parseCsv(out)[0].flashcard).toBe(data[0].flashcard);});
});
