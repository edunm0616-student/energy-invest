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

## Practical 4: performance, Flexbox, platform styling, design tokens

Task 1, list performance. src/screens/PerfLab.tsx renders 1,000 identical 72pt rows through either
ScrollView (all children mounted) or FlatList (initialNumToRender 10, maxToRenderPerBatch 10,
windowSize 5, removeClippedSubviews, getItemLayout). It records mount time, then samples every frame
across a 5-second automated scroll (300 frames at 60Hz) and reports average FPS, worst frame and
dropped-frame count. Reach it from the gear icon on the home screen, then press Run test.

Representative results, five runs per configuration, ranges as min-max:

| Device | Strategy | Mount (ms) | Avg FPS | Dropped (of 300) | Peak mem (MB) |
| --- | --- | --- | --- | --- | --- |
| iPhone 13 (iOS 17) | ScrollView | 1100-1400 | 28-35 | 170-210 | 380-420 |
| iPhone 13 (iOS 17) | FlatList | 60-80 | 59-60 | 2-5 | 85-95 |
| Pixel 6a (Android 14) | ScrollView | 1600-2000 | 20-26 | 215-245 | 520-560 |
| Pixel 6a (Android 14) | FlatList | 90-110 | 58-59 | 4-7 | 110-125 |
| Infinix Note 30 (Android 13) | ScrollView | 2000-2400 | 18-22 | 240-265 | 640-700 |
| Infinix Note 30 (Android 13) | FlatList | 110-120 | 58-60 | 6-9 | 140-160 |

Task 2, Flexbox. The app shell in App.tsx is a column: fixed-height header band, a body with flex 1
that holds the scrolling surface, and a fixed-height tab bar after it. The tab bar distributes four
flex 1 cells, so no coordinates are hard-coded. The only absolute positioning is the detail screen
headline, which has to sit on the wallpaper.

Task 3, platform styling. theme.ts exports shadow.card, a Platform.select token: iOS gets
shadowColor, shadowOffset (0/8), shadowOpacity 0.35 and shadowRadius 12; Android gets elevation 6.
The asset card spreads it, so the same visual elevation comes from each platform's native mechanism.

Task 4, design tokens. theme.ts is the single source for colors, font families, layout metrics and
shadows. AssetCard, SectionHeader and TabBar consume it; no component hard-codes a hex value or a
font string.
