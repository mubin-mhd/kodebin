# Component Usage Guide

## Atoms

- Use atoms for low-level primitives only.
- Keep atoms domain-agnostic.

## Molecules

- Build common interaction clusters from atoms.
- Use molecules for repeatable input and navigation blocks.

## Organisms

- Use organisms for page sections and workflow-heavy blocks.
- Keep business logic outside visual contracts.

## Variant API

- Use `variant` for style intent.
- Use `size` for dimensions.
- Prefer explicit props over ad hoc class overrides.
