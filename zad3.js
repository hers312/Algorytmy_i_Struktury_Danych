function WskażPowtórkę(liczby) {
  // return [indeks1, indeks2]
  // przy braku powtórki zwrócić pustą tablicę

  if (!Array.isArray(liczby) || liczby.length < 4) return [];

  const firstSeen = new Map();

  // suma pierwszej trójki (start = 0)
  let sum = liczby[0] + liczby[1] + liczby[2];
  firstSeen.set(sum, 0);

  for (let i = 1; i <= liczby.length - 3; i++) {
    // przesuwamy okno o 1: odejmujemy element, który wypada, dodajemy nowy
    sum = sum - liczby[i - 1] + liczby[i + 2];

    if (firstSeen.has(sum)) {
      return [firstSeen.get(sum), i];
    }
    firstSeen.set(sum, i);
  }

  return [];
}