<script lang="ts">
  import { dismiss, pause, resume, type Toast } from './toast';
  import Progress from './progress/Progress.svelte';

  export let toast: Toast;
</script>

<div
  class="toast"
  class:toast--success={toast.kind === 'success'}
  class:toast--error={toast.kind === 'error'}
  role="status"
  aria-live="polite"
  on:mouseenter={() => pause(toast.id)}
  on:mouseleave={() => resume(toast.id)}
  on:focusin={() => pause(toast.id)}
  on:focusout={() => resume(toast.id)}
>
  <p class="toast__message">{toast.message}</p>
  <button
    class="toast__close"
    type="button"
    aria-label="Dismiss notification"
    on:click={() => dismiss(toast.id)}
  >
    &times;
  </button>
  <Progress remaining={toast.remaining} duration={toast.duration} />
</div>

<style>
  .toast {
    position: relative;
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
    padding: 0.75rem 1rem 0.875rem;
    overflow: hidden;
    border: 1px solid #d4d4d8;
    border-left: 4px solid #52525b;
    border-radius: 0.5rem;
    background: #fff;
    color: #18181b;
    box-shadow: 0 4px 12px rgb(0 0 0 / 8%);
  }

  .toast--success {
    border-left-color: #15803d;
  }

  .toast--error {
    border-left-color: #b91c1c;
  }

  .toast__message {
    flex: 1;
    margin: 0;
    font: inherit;
  }

  .toast__close {
    border: 0;
    background: none;
    color: inherit;
    font-size: 1.25rem;
    line-height: 1;
    cursor: pointer;
    opacity: 0.6;
  }

  .toast__close:hover,
  .toast__close:focus-visible {
    opacity: 1;
  }
</style>
