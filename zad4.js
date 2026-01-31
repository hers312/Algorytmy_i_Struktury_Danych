function SprawdźNawiasy(napis) {
	napis = String(napis);

	// Stos otwarć
	const stos = [];

	const otwDoZam = {
		"„": "”", 
		"»": "«", 
		"(": ")"
	};

	// Mapa odwrotna: znak zamykający -> znak otwierający
	const zamDoOtw = {
		"”": "„",
		"«": "»",
		")": "("
	};

	// Opisy typów bloków (do komunikatów)
	const opis = {
		"„": "cytat/cudzysłów przecinkowy („ ”)",
		"»": "cytat/cudzysłów szeryfowy (» «)",
		"(": "nawias okrągły (( ))"
	};

	for (let i = 0; i < napis.length; i++) {
		const ch = napis[i];

		// Otwierający
		if (otwDoZam[ch]) {
			stos.push(ch);
			continue;
		}

		// Zamykający
		if (zamDoOtw[ch]) {
			if (stos.length === 0) {
				return {
					poprawne: false,
					komunikat: `Błąd na pozycji ${i}: napotkano znak zamykający "${ch}" bez odpowiadającego mu otwarcia.`
				};
			}

			const ostatniOtw = stos[stos.length - 1];
			const oczekiwanyZam = otwDoZam[ostatniOtw];

			if (ch === oczekiwanyZam) {
				stos.pop();
			} else {
				return {
					poprawne: false,
					komunikat: `Błąd na pozycji ${i}: niedopasowane domknięcie. Oczekiwano "${oczekiwanyZam}", a otrzymano "${ch}".`
				};
			}
		}
	}

	// Po przejrzeniu całego napisu: sprawdź niedomknięte bloki
	if (stos.length > 0) {
		const niedomkniete = Array.from(new Set(stos)).map(z => opis[z] || `nieznany blok (${z})`);
		return {
			poprawne: false,
			komunikat: `Błąd: nie domknięto wszystkich bloków. Niedomknięte: ${niedomkniete.join(", ")}.`
		};
	}

	return { poprawne: true, komunikat: "OK" };
}
