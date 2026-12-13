import { isPortal, parsePortalOrigins } from './portal';

describe('parsePortalOrigins', () => {
  it('maps each origin to its portal', () => {
    const map = parsePortalOrigins('https://kira.example.com=kira,https://studio.example.com=studio');
    expect([...map]).toEqual([
      ['https://kira.example.com', 'kira'],
      ['https://studio.example.com', 'studio'],
    ]);
  });

  it('allows several origins for one portal, e.g. two local dev ports', () => {
    const map = parsePortalOrigins('http://localhost:5173=kira, http://localhost:5182=kira');
    expect(map.get('http://localhost:5173')).toBe('kira');
    expect(map.get('http://localhost:5182')).toBe('kira');
  });

  it('normalises host case and a default port, the way browsers send Origin', () => {
    const map = parsePortalOrigins('https://Kira.Example.com:443=kira');
    expect([...map.keys()]).toEqual(['https://kira.example.com']);
  });

  it('ignores a trailing comma', () => {
    expect(parsePortalOrigins('https://a.example=kira,').size).toBe(1);
  });

  it.each([
    ['unset', undefined, /at least one/],
    ['empty', '', /at least one/],
    ['missing =', 'https://a.example', /origin=portal/],
    ['unknown portal', 'https://a.example=admin', /not a portal/],
    ['a path', 'https://a.example/app=kira', /origin only/],
    ['a trailing slash', 'https://a.example/=kira', /origin only/],
    ['a query', 'https://a.example?x=1=kira', /origin only/],
    ['not a URL', 'kira.example.com=kira', /not a URL/],
    ['a non-http scheme', 'ftp://a.example=kira', /http or https/],
    ['a duplicate', 'https://a.example=kira,https://A.example=studio', /listed twice/],
  ])('refuses %s, at boot', (_label, value, message) => {
    expect(() => parsePortalOrigins(value)).toThrow(message);
  });
});

describe('isPortal', () => {
  it('knows exactly the two portals', () => {
    expect(isPortal('kira')).toBe(true);
    expect(isPortal('studio')).toBe(true);
    expect(isPortal('admin')).toBe(false);
    expect(isPortal(undefined)).toBe(false);
  });
});
