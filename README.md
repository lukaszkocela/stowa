# Stowarzyszenie na Rzecz Dzieci i Młodzieży — strona (React + TypeScript)

Prototyp strony stowarzyszenia w kolorystyce „WordPress" (ciepła beż + zieleń + bursztyn,
EB Garamond + JetBrains Mono). Stack: **Vite + React 18 + TypeScript**, bez zależności na router
(lekka nawigacja przez Context).

## Start

```bash
npm install
npm run dev      # tryb deweloperski (http://localhost:5173)
npm run build    # typecheck (tsc) + produkcyjny build do /dist
npm run preview  # podgląd builda
```

## Struktura

```
src/
  main.tsx              # punkt wejścia
  App.tsx               # stan strony + przełączanie podstron
  nav-context.ts        # nawigacja bez routera (Context)
  types.ts              # typy: Page, NewsItem, BoardMember, ...
  data.ts               # CAŁA treść (menu, aktualności, zarząd, dokumenty)
  styles.css            # design tokens (zmienne CSS) + komponenty
  components/           # Logo, Icon, PlaceholderImage, Layout
  pages/                # 7 podstron
```

## Co podmienić (oznaczone w nawiasach `[...]`)

- `src/data.ts` — imiona i role Zarządu / Komisji, aktualności, dokumenty.
- `src/pages/Oferta.tsx` — numer **KRS** i numer **konta** (IBAN).
- `src/pages/Kontakt.tsx` — adres, e-mail, telefon.
- `src/components/Layout.tsx` — KRS w stopce.
- `PlaceholderImage` → podmień na `<img src=... />` z prawdziwymi zdjęciami.

## Dodanie aktualności

Dopisz obiekt do tablicy `news` w `src/data.ts` — TypeScript wymusi poprawną kategorię
(`'Relacja' | 'Reportaż' | 'Album'`). Nic więcej nie trzeba ruszać.

## Deploy na GitHub Pages

`vite.config.ts` ma `base: './'` (ścieżki względne). Zbuduj `npm run build` i opublikuj
zawartość `/dist` (np. przez GitHub Actions albo gałąź `gh-pages`). Dla strony projektowej
`user.github.io/repo` możesz zamiast tego ustawić `base: '/repo/'`.

## Uwaga

Pominąłem zakładkę „Koszty i obsługa" z prototypu HTML — to było narzędzie porównawcze dla
zarządu, a nie część samej strony. Mogę ją dodać jako osobną podstronę, jeśli ma być w serwisie.
