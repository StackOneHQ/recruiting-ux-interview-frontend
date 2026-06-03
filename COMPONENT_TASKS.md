# Component tasks

These components exist as **typed stubs** — the prop contract is defined, but the
implementation throws. You may be asked to build one of them during the session.
Follow the conventions of the existing primitives in `src/components/ui/`
(typed props, Tailwind + the tokens in `tailwind.config.js`, the `cn` helper,
one component per file). Wire your component into the app where it makes sense.

Build whatever you're assigned to a quality you'd ship: think about states,
keyboard interaction, accessibility, and how reusable the API is.

---

## `ui/Spinner` — loading indicator

A small, accessible busy indicator.

- Props: `size?` (px), `label?` (accessible text), `className?`.
- An animated indicator (CSS animation is fine).
- Accessible to screen readers (e.g. `role="status"` + a visually-hidden label).
- Honors `prefers-reduced-motion`.

Where it could go: the list currently shows nothing while logs load.

## `ui/Skeleton` — content placeholder

A shimmer/placeholder block for loading states.

- Props: `width?`, `height?` (number → px, or string), `circle?`, `className?`.
- Reserves layout space so content doesn't shift in when it arrives (avoid CLS).
- Subtle pulse/shimmer; honors `prefers-reduced-motion`.

Where it could go: skeleton table rows while the first page loads.

## `ui/MultiSelect` — multi-value filter dropdown

A dropdown that lets the user pick several values (e.g. multiple status codes or
providers at once). The API already accepts comma-separated values on `/logs`
(`status`, `method`, `provider`).

- Props: `options: {label, value}[]`, `value: string[]`, `onChange(value)`,
  `placeholder?`, `className?` (controlled component).
- Open/close on click; selected values shown as removable chips or a summary.
- Full keyboard support: open/close, arrow-key navigation, toggle with
  Enter/Space, `Esc` to close, focus returns to the trigger.
- Appropriate ARIA (listbox/combobox roles, `aria-expanded`, `aria-selected`).
- Closes on outside click.

Where it could go: replace one or more of the single-select filters.

## `SidePanel` — slide-over panel

A right-hand slide-over (drawer) for showing detail without leaving the page —
an alternative to the current modal.

- Props: `open`, `onClose`, `title?`, `width?`, `children`.
- Slides in from the right over a backdrop; backdrop click and `Esc` close it.
- Focus management: trap focus while open, restore focus to the trigger on close.
- Accessible dialog semantics (`role="dialog"`, `aria-modal`, labelled by title).
- Smooth enter/exit transition; honors `prefers-reduced-motion`.

Where it could go: show a log's full detail in a side panel instead of the modal.
