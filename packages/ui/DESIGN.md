---
name: Box Music
library: heroui-native
styles: heroui-native/styles
platforms: [ios, android]
modes: [light, dark, ocean, sunset]
source: https://heroui.com/native/DESIGN.md
---

# Box Music

Design for a listener returning to their library. Make it easy to spot the current track, resume playback, and scan playlists. Give titles more visual weight than counts, timestamps, and account controls. Keep these priorities consistent across themes.

This guide adapts [HeroUI Native’s design guidance](https://heroui.com/native/DESIGN.md) for the shared UI package and mobile app. Use the installed HeroUI styles for Light and Dark and [themes.css](src/theme/themes.css) for Ocean and Sunset. Keep exact color and shadow values in CSS.

## Appearance

| Theme  | Native scheme | Visual cues                                                             |
| ------ | ------------- | ----------------------------------------------------------------------- |
| Light  | Light         | Pale neutral background, white cards, blue accent                       |
| Dark   | Dark          | Near-black background, charcoal cards, blue accent                      |
| Ocean  | Dark          | Deep blue background, lighter blue surfaces, cyan accent with dark ink  |
| Sunset | Light         | Warm cream background, ivory surfaces, orange-red accent with light ink |

**System** follows the device’s light or dark preference. Keep System checked while the device changes appearance. Use [useAppTheme](src/theme/use-app-theme.ts) for the selected choice, theme changes, and native appearance. Use `isDark` for system bar contrast so Ocean gets light icons too.

Use the same semantic Uniwind utilities in all four themes. For native props that need a color value, such as an icon tint, use `useThemeColor`.

| Element               | Treatment                                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Screen and main text  | `bg-background`, `text-foreground`                                                                                   |
| Library cards         | `bg-surface`, `text-surface-foreground`, `shadow-surface`                                                            |
| Secondary information | `text-muted` for track counts, playback status, and supporting icons                                                 |
| Primary action        | Pair `bg-accent` with `text-accent-foreground`. Hardcoded white labels lose contrast on Ocean.                       |
| Sheets and menus      | `bg-overlay`, `text-overlay-foreground`, `shadow-overlay`, and `bg-backdrop` behind the layer                        |
| Validation            | Use `text-danger` with a specific message. Sunset’s accent and danger colors are close, so color alone is ambiguous. |

## Library and playback

- **Now playing.** Follow [NowPlayingCard](src/molecules/now-playing-card.tsx). Put the title first in semibold, then a muted status such as “Now playing” or “Tap to resume”. Change the icon and accessible label with playback state. Keep the whole row pressable.
- **Playlists.** Follow [PlaylistCard](src/molecules/playlist-card.tsx). Allow two lines for a medium-weight name and show the track count below. Reserve a transparent `border-2` so selecting a playlist can switch to `border-accent` without moving the content. Expose the selected state to screen readers. Keep selection independent of playback.
- **Artwork.** Keep cover art square. In compact rows, fit it into the existing `size-12 rounded-xl` slot. Use [IconTile](src/atoms/icon-tile.tsx) when artwork is missing so the title stays aligned. Keep controls legible regardless of the artwork’s colors.
- **Empty and pending states.** Show “No playlists yet.” only after an empty result. While loading, preserve the row layout. If loading fails, explain what happened and offer a retry.

## Layout and type

Use [DashboardTemplate](src/templates/dashboard-template.tsx) for the Home overview. Keep one column of sections with `gap-8` between them and `gap-3` from each heading to its content. Use `p-4` on narrow screens and `sm:p-6` as the window widens.

| [CardGrid](src/organisms/card-grid.tsx) | Narrow | `sm` | `lg` |
| --------------------------------------- | -----: | ---: | ---: |
| Playlists                               |      1 |    2 |    4 |
| Compact stats                           |      2 |    4 |    4 |

Keep the center gap on wide foldables. Use `rounded-2xl` with continuous corners for cards, `p-3` for media rows, and `p-4` for stats. Let the theme handle elevation.

Use `Typography.Heading` with `h2` for the auth brand and `h5` for section headings. Use `body-sm` for metadata. Give titles `min-w-0 flex-1` containers and keep font scaling enabled. Use tabular figures for stats and elapsed time so changing digits stay aligned.

## Screens and scrolling

- [Screen](src/templates/screen.tsx) provides the themed background, side insets, and Android system bar and keyboard handling. Its child owns scrolling.
- Use [ScreenScroll](src/templates/screen-scroll.tsx) for bounded content such as auth forms and the Home overview. It includes `Screen` and a `ScrollView`. Keep `.map()` for small grids such as stats and the Top Playlists preview.
- For a full library or a growing collection, render a `FlatList` or `SectionList` directly inside `Screen`. Put surrounding content in the list header and footer. Avoid nesting a vertical list inside a vertical `ScrollView`.
- On iOS, set `contentInsetAdjustmentBehavior="automatic"` on the scrolling child and use `automaticallyAdjustKeyboardInsets` for editable lists. Check bottom controls before adding more padding.

## Native interaction

- Keep the [auth form](src/templates/auth-template.tsx) below the brand on phones and beside it from `sm` up. Use `FormField` for inline validation and `FormMessage` for submission errors. Keep the submit action reachable above the keyboard and disable repeat submissions while pending.
- Keep reading order logical in right-to-left layouts.
- Use HeroUI’s compound parts, including `Button.Label` for button text. Preserve the portal and dismissal behavior of sheets and menus. Use native `onPress`, label icon-only actions, and expand small touch targets with `hitSlop`.
- Use motion to show a press, selection, or transition. Prefer the component’s `animation` API and respect Reduce Motion. Playback state must remain clear with animations off.

## Review in Storybook

Start with the [Auth, Dashboard, and DashboardEmpty stories](src/pages/pages.stories.tsx). Check the affected flows on iOS and Android.

1. Switch through all four themes, then select System and change device appearance. Check headers, keyboard, and status bar contrast.
2. Try long titles and larger text on narrow and wide screens. Confirm artwork, counts, and controls remain usable.
3. Toggle playback and playlist selection independently. Check labels and state with VoiceOver or TalkBack.
4. Open the keyboard, trigger a validation error, and confirm the message and submit action are reachable.
