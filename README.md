# svelte-toast

Small toast queue for Svelte with a countdown that pauses on hover and on keyboard focus.
The store is under 100 lines, ships no runtime dependencies, and keeps at most five toasts
on screen so a burst of errors cannot bury the page.

## Why

Most toast libraries dismiss while the user is still reading. This one freezes the timer
on `mouseenter` and `focusin`, so notifications stay reachable for pointer and keyboard users.
Toasts render in a `role="status"` region with a plain dismiss button and a thin progress
bar that shows how long the current toast has left.

## Install

```sh
pnpm add svelte-toast
```

Requires Svelte 4 or 5.

## Usage

Mount the toaster once, near the root of the app:

```svelte
<script lang="ts">
  import { Toaster } from 'svelte-toast';
</script>

<Toaster />
```

Push from anywhere:

```ts
import { push } from 'svelte-toast';

const id = push('Draft saved', { kind: 'success' });
push('Connection lost, retrying', { kind: 'error', duration: 0 });
```

## API

| Export | Signature | Notes |
| --- | --- | --- |
| `push` | `(message, options?) => number` | `options.kind` is `info` (default), `success`, or `error`. `options.duration` defaults to 5000 ms; `0` means sticky. |
| `dismiss` | `(id) => void` | Removes a toast immediately. |
| `pause` / `resume` | `(id) => void` | Timer control; `Toast` wires these to hover and focus. |
| `clear` | `() => void` | Removes every toast. |
| `toasts` | readable store | Only for advanced rendering; `Toaster` consumes it. |
| `Toast` | component | Single item, takes a `toast` prop and draws its own progress bar. |
| `Toaster` | component | Fixed stack in the bottom-right corner. |
| `Progress` | component | Standalone bar; takes `remaining` and `duration` in ms. |

A live REPL is linked from the repo description: `https://svelte.dev/repl/<repl-id>`.

## Layout

```
src/lib/
  toast.ts               store, timers, pause/resume bookkeeping
  Toast.svelte           one toast with timer hooks, dismiss button and progress bar
  Toaster.svelte         fixed stack, renders the queue
  progress/progress.ts   remaining/duration clamping
  progress/Progress.svelte  countdown bar
  index.ts               public exports
```

## License

MIT
