# Accessibility

labsUI aims for WCAG 2.2 AA in every component, in light and dark mode. An
accessibility barrier is a bug.

## What to expect

- WAI-ARIA patterns and full keyboard support
- Visible focus and pointer targets of at least 24 × 24 px
- Text contrast of at least 4.5:1 for all eight accent colors
- Reduced motion respected everywhere

The [README](README.md#accessibility-and-browsers) lists the automated checks and
the browsers they cover.

## Known limitations

- Automated rules cover roughly half of the WCAG criteria. This is not a full
  conformance audit.
- Not yet tested: screen readers, iOS Safari and Android Chrome on real phones,
  Samsung Internet.
- You own the copied code. Your edits, content and custom colors need their own
  checks.

## Reporting a barrier

Open an [accessibility report][report], or write to <contact@kznlabs.com> if you
can't use GitHub. Name the component, your browser and any assistive technology,
and say what you expected to happen.

## Contributing

Changes to a component keep it usable by keyboard, name every control and hold
contrast in both themes. The details are under "Focus and WCAG" in
[components.md](.claude/rules/components.md#focus-and-wcag).

[report]: https://github.com/kznlabs/labsUI/issues/new?template=accessibility.yml
