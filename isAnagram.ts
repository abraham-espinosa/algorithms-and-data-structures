function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }
  const counter = new Map<string, [number, number]>();
  for (let i: number = 0; i < s.length; i++) {
    const characterS: string = s[i];
    const characterT: string = t[i];
    counter.set(characterS, counter.has(characterS) ? [counter.get(characterS)![0] + 1, counter.get(characterS)![1]] : [1, 0]);
    counter.set(characterT, counter.has(characterT) ? [counter.get(characterT)![0], counter.get(characterT)![1] + 1] : [0, 1]);
  }
  for (const [key, value] of counter) {
    if (value[0] !== value[1]) {
      return false
    }
  }
  return true;
}