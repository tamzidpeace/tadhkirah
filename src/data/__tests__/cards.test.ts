import { describe, expect, it } from 'vitest';
import { CARDS } from '../cards';
import { DECKS } from '../decks';
import { DHIKR_LIST } from '../dhikr';

describe('Tadhkirah verified dataset', () => {
  it('contains exactly 36 cards: 12 dua, 12 ayah, 12 hadith with unique IDs', () => {
    expect(CARDS).toHaveLength(36);

    const ids = new Set(CARDS.map((c) => c.id));
    expect(ids.size).toBe(36);

    expect(CARDS.filter((c) => c.category === 'dua')).toHaveLength(12);
    expect(CARDS.filter((c) => c.category === 'ayah')).toHaveLength(12);
    expect(CARDS.filter((c) => c.category === 'hadith')).toHaveLength(12);
  });

  it('requires arabic and transliteration on dua and ayah cards, forbids them on hadith cards', () => {
    for (const card of CARDS) {
      if (card.category === 'dua' || card.category === 'ayah') {
        expect(card.arabic?.trim().length, `${card.id} missing arabic`).toBeGreaterThan(0);
        expect(card.transliteration?.bn.trim().length, `${card.id} missing bn translit`).toBeGreaterThan(0);
        expect(card.transliteration?.en.trim().length, `${card.id} missing en translit`).toBeGreaterThan(0);
      } else {
        expect(card.arabic, `${card.id} hadith must not have arabic`).toBeUndefined();
        expect(card.transliteration, `${card.id} hadith must not have transliteration`).toBeUndefined();
        expect(['Sahih', 'Hasan']).toContain(card.grade);
      }
    }
  });

  it('has non-empty bilingual content and valid grades for every card', () => {
    for (const card of CARDS) {
      expect(card.title.bn.trim().length, `${card.id} title.bn`).toBeGreaterThan(0);
      expect(card.title.en.trim().length, `${card.id} title.en`).toBeGreaterThan(0);
      expect(card.meaning.bn.trim().length, `${card.id} meaning.bn`).toBeGreaterThan(0);
      expect(card.meaning.en.trim().length, `${card.id} meaning.en`).toBeGreaterThan(0);
      expect(card.fazilat.bn.trim().length, `${card.id} fazilat.bn`).toBeGreaterThan(0);
      expect(card.fazilat.en.trim().length, `${card.id} fazilat.en`).toBeGreaterThan(0);
      expect(card.whenToRead.bn.trim().length, `${card.id} whenToRead.bn`).toBeGreaterThan(0);
      expect(card.whenToRead.en.trim().length, `${card.id} whenToRead.en`).toBeGreaterThan(0);
      expect(card.reference.bn.trim().length, `${card.id} reference.bn`).toBeGreaterThan(0);
      expect(card.reference.en.trim().length, `${card.id} reference.en`).toBeGreaterThan(0);
      expect(['Quran', 'Sahih', 'Hasan']).toContain(card.grade);
    }
  });

  it('maps every card to valid decks and gives every deck at least 4 cards', () => {
    const deckIds = new Set(DECKS.map((d) => d.id));
    expect(DECKS).toHaveLength(6);

    for (const card of CARDS) {
      expect(card.deckIds.length, `${card.id} must belong to >= 1 deck`).toBeGreaterThanOrEqual(1);
      for (const did of card.deckIds) {
        expect(deckIds.has(did), `${card.id} references unknown deck ${did}`).toBe(true);
      }
    }

    for (const deck of DECKS) {
      const count = CARDS.filter((c) => c.deckIds.includes(deck.id)).length;
      expect(count, `deck ${deck.id} has fewer than 4 cards`).toBeGreaterThanOrEqual(4);
    }
  });

  it('contains 7 authentic adhkar with positive targets', () => {
    expect(DHIKR_LIST).toHaveLength(7);
    for (const item of DHIKR_LIST) {
      expect(item.arabic.trim().length).toBeGreaterThan(0);
      expect(item.transliteration.bn.trim().length).toBeGreaterThan(0);
      expect(item.transliteration.en.trim().length).toBeGreaterThan(0);
      expect(item.target).toBeGreaterThan(0);
    }
  });
});
