# Design guide

The look comes from the club's matchday posters, crest and shirt. Follow these rules so that new
pages match the rest.

## Principles

- Real material only: the club's own photos, crest, kits and sponsors.
- One signature per area (the sash, the flight path). Keep everything around it quiet.
- Motion answers something the visitor does. The one exception is the sash dropping into place
  on the home page. Respect the "reduce motion" setting.

## Colour

Defined in `src/app/globals.css`.

| Name | Value | Use |
|---|---|---|
| royal | `#0a2a9c` | Headings, buttons, selected items |
| navy | `#0a1647` | Countdown, squad band, footer |
| sky | `#2b95e6` | Accents and focus outline |
| leaf | `#038545` | Wins, sash and accents |
| ink | `#0b1533` | Body text |
| quiet | `#4a5674` | Secondary text |
| line | `#cfdaea` | Borders |
| mist | `#edf3fa` | Tinted sections and hover |

## Type

- Kanit 800 italic, through the `poster` class: headings, tabs and scores.
- Hanken Grotesk: everything else.
- Page and section titles pair a solid word with an `outlined` word.

## Shape and spacing

- Buttons, tabs and navigation items are pills (`rounded-full`).
- Panels and cards use `rounded-2xl`; large photos and kit cards use `rounded-3xl`.
- Page width comes from the `shell` class.
- Home page sections use `py-12`, and `md:py-24` on wider screens.

## Components

| Component | File |
|---|---|
| Buttons, section and page titles, sash | `components/brand.tsx` |
| Match rows, form badges, league table | `components/matches.tsx` |
| Flight path | `components/flight-path.tsx` |
| Kit cards | `components/kit-room.tsx` |
| Tabs | `components/profile-tabs.tsx`, `components/team-tabs.tsx` |
| Header and menu | `components/site-frame.tsx`, `components/site-nav.tsx` |

## Accessibility

- Aim for touch targets of at least 44px on main controls.
- Keep the keyboard focus outline visible and never hidden behind the header.
- Do not rely on colour alone: form badges also carry a letter.

A full accessibility audit has not been done.

## Screen sizes

- Below 768px: the menu sits on its own row under the crest, at the top.
- Below 1024px: the hero photo sits above the fixture and fades into it.
- From 1024px: angled photo beside the fixture.
- From 1920px: the base text size grows so the layout scales on large monitors and TVs.
