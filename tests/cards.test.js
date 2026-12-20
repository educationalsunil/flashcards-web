import { describe,it,expect } from 'vitest';
import { normalizeCard,duplicateQuestion,matchesMode,setRating,contentIdentity } from '../src/domain/cards.js';
const sample={id:'1',category:'Science',flashcard:'What is force?',description:'A push or pull',reviewFlag:'N'};
describe('card domain',()=>{
 it('validates required content and normalizes ReviewFlag',()=>{expect(normalizeCard(sample).reviewFlag).toBe('N');expect(()=>normalizeCard({...sample,category:' '})).toThrow();});
 it('detects duplicate questions case-insensitively',()=>{expect(duplicateQuestion([sample],{...sample,flashcard:' what is FORCE? '})).toBe(true);});
 it('matches review modes',()=>{expect(matchesMode(sample,'NotFlagged')).toBe(true);expect(matchesMode(setRating(sample,2),'Good')).toBe(true);expect(matchesMode(setRating(sample,2),'Again')).toBe(false);});
 it('keeps content identity stable',()=>{expect(contentIdentity(sample)).toBe(contentIdentity({...sample,id:'2'}));});
 it('preserves the Y/N flag when setting a rating',()=>{expect(setRating({...sample,reviewFlag:'Y'},3).reviewFlag).toBe('Y3');});
});
