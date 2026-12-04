<script lang="ts">
  import { toasts } from './toast';
  import Toast from './Toast.svelte';
</script>

<div class="toaster" aria-label="Notifications">
  {#each $toasts as toast (toast.id)}
    <Toast {toast} />
  {/each}
</div>

<style>
  .toaster {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: min(22rem, calc(100vw - 2rem));
  }
</style>
