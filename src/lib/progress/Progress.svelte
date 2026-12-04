<script lang="ts">
  import { remainingRatio } from './progress';

  export let remaining: number;
  export let duration: number;

  $: scale = remainingRatio(remaining, duration);
</script>

<div class="track" aria-hidden="true">
  <div class="bar" style:transform="scaleX({scale})"></div>
</div>

<style>
  .track {
    position: absolute;
    inset: auto 0 0;
    height: 2px;
    overflow: hidden;
    background: rgb(0 0 0 / 6%);
  }

  .bar {
    height: 100%;
    background: currentColor;
    opacity: 0.35;
    transform-origin: left;
    transition: transform 100ms linear;
  }
</style>
