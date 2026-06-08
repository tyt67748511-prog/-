# Design System

## Design Read

Reading this as a developer resource portal for design-conscious frontend builders, with a mechanical editorial language that combines expressive form and rigorous calibration.

## Taste Skill Dials

- DESIGN_VARIANCE: 8
- MOTION_INTENSITY: 6
- VISUAL_DENSITY: 4

## Visual Direction

- Theme: fixed light theme
- Strategy: restrained neutral field with one committed orange-red signal color
- Forms: sharp editorial divisions, 10 to 12px interactive radii, pills only for filters
- Typography: Archivo Variable with Chinese system sans fallbacks
- Motion: one hero entrance, one signal strip, and state-driven command transitions
- Imagery: one original 3D sculpture used decisively, with separate crops

## Tokens

Colors, spacing, typography, easing, and max-width live in `src/styles/global.css`. Components must consume those tokens instead of introducing local color systems.

## Anti-Patterns

- No purple or blue glow
- No gradient text
- No glass cards
- No repeated three-column feature cards
- No nested cards
- No bounce or elastic easing
- No repeated section eyebrows
- No em dash in visible copy
