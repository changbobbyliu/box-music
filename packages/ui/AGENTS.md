# Shared UI and mobile

These instructions apply only to `packages/ui/` and `apps/box-mobile/` in the repository. For tasks spanning other packages, apply them only to the UI and mobile changes.

- Follow [DESIGN.md](./DESIGN.md) for Box Music’s visual and interaction decisions across all four themes.
- When writing or reviewing stories, decorators, or preview parameters in `packages/ui/`, follow the [React Native Storybook writing skill](.agents/skills/writing-react-native-storybook-stories/SKILL.md). Check version-specific APIs against the installed `@storybook/react-native` version.
- For HeroUI Native work, follow the [shared UI skill](.agents/skills/heroui-native/SKILL.md) in `packages/ui/` or the [mobile skill](../../apps/box-mobile/.agents/skills/heroui-native-mobile/SKILL.md) in `apps/box-mobile/`. Use the `heroui-native` MCP server for component APIs and theme variables. If MCP is unavailable, run the fallback scripts from the shared UI skill directory.
- Check `packages/ui/src/index.ts` for existing components before adding new ones. Keep reusable components and page layouts in `packages/ui/src/` and update the corresponding Storybook stories.
- Expose the public UI API through `packages/ui/src/index.ts` using explicit named re-exports. Mark types with `type`, group components by atomic design layer, and keep theme exports together. Avoid `export *` and keep internal helpers out of the index.
- Keep Expo Router routes, session state, and app-specific data in `apps/box-mobile/src/`. Import shared components from `@boobareth/ui`.
- Use Tailwind CSS v4 through Uniwind. Prefer semantic tokens from `packages/ui/src/theme/themes.css` so components follow the active theme.
