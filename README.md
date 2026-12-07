# Energy Invest

A React Native / Expo replication of a dark "energy investing" finance app: a home screen with a
gradient portfolio card, a dark cartography card, horizontal stock rails, and a full-bleed
detail screen with the headline set on top of the wallpaper.

## Run it

    npm install
    npx expo start

Press i for the iOS simulator, a for Android, or scan the QR code with Expo Go.
Web: npx expo start --web

## Screens

Home (src/screens/HomeScreen.tsx)
- Static 9:41 status bar (MockStatusBar) so the mock reads like the reference.
- Portfolio card: #2E453B to #18241F diagonal gradient, "5.04% aggregated increase" pill,
  total investment, and the SVG money-plant illustration (MoneyPlant.tsx).
- Cartography card: assets/img/map.png, a dark map with dotted settlement texture, a road web,
  district labels (Ikoya, Igodan, Okitupa, Egure Jom, Ago Bonema), gold demand blobs and the white
  route exiting the top-right corner.
- "Available Stocks" rail: 172x142 cards, image 162x142, inline change pill with chevron.
- "Active investments" rail: image-only tiles.

Detail (src/screens/DetailScreen.tsx)
- Image is flush to the screen edges with a 17pt top radius and runs behind the headline.
- 48pt translucent back button, white headline (38/50, -1.4 tracking) with the reference's exact
  five line breaks, right-edge scroll track with a white thumb.
- Tapping any card on Home opens its detail; each asset carries its own headline and an
  optional detailImage.

Tab bar (src/components/TabBar.tsx)
- Custom SVG icons: card-style home, bolt, tree, stacked feed. Four tabs, active tab in white.

## Layout system

Everything derives from src/theme.ts: colours, the Inter weight map, and layout.pad /
layout.statusH / layout.tabH. Sizes were measured off the reference design and matched to
within a few points at 393pt width.

## Assets

assets/img/ holds the photography and the generated map. genmap3.py (kept outside the app)
regenerates the map if you want different cartography.

## Notes

- TypeScript, no navigation library: a single useState in App.tsx swaps Home for Detail, which
  keeps the animation surface small.
- Inter is loaded via @expo-google-fonts/inter so weights are identical on iOS, Android and web.
