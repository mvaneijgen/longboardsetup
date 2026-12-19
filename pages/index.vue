<template>
  <div>
    <div class="alloy-page alloy-page--setup">
      <SetupUI/>
    </div>
    <!-- work:guide -->
    <details class="tool-guide">
      <summary>How to use Longboard Setup</summary>
      <p>Build a longboard setup from decks, trucks and wheels and share it with another rider.</p>
      <p>Choose a deck, add trucks and wheels, then name your setup. Copy the share link to ask a friend for feedback.</p>
      <h2>What if my bearings are missing?</h2>
      <p>Add a custom part and enter the name yourself. Check the dimensions with the manufacturer before buying parts.</p>
      <p><a href="https://foldform.mvaneijgen.nl/">Foldform</a> · <a href="https://mvaneijgen.nl/keyboard/">Handwired Keyboards</a> · <a href="https://mvaneijgen.nl/work/#longboardsetup">All projects</a> · <a href="https://mvaneijgen.nl/">Mitchel van Eijgen</a></p>
    </details>
    <!-- /work:guide -->
    <Footer/>
  </div>
</template>

<script>
import SetupUI from "@/components/setup/SetupUI.vue";
import Footer from "@/components/Footer.vue";

export default {
  transition: "page-alt",
  components: {
    SetupUI,
    Footer
  }
};
</script>

<style scoped>
.tool-guide { color: white; max-width: 70ch; margin: 0 auto; padding: 1em 1.25em; font-size: 14px; line-height: 1.55; text-align: left; }
.tool-guide summary { cursor: pointer; font-weight: 600; }
.tool-guide p, .tool-guide h2 { margin: .75em 0 0; font-size: inherit; line-height: inherit; letter-spacing: normal; }
.tool-guide a { color: inherit; text-decoration: underline; text-underline-offset: .15em; }
</style>

