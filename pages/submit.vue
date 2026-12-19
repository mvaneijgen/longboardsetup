<template>
  <div>
    <div class="alloy-page alloy-page--content alloy-page--about">
      <div class="alloy-conttent alloy-text-light">
        <section>
          <h1>Suggest a product or correction</h1>
          <p>Send the brand, model, size and a product link. For a correction, include the current product name and what needs changing.</p>
          <p>For multiple products, attach a CSV or JSON file to your email.</p>
          <a :href="'mailto:' + $store.state.default.me.email + '?subject=Longboard%20Setup%20catalog'" class="btn btn--large">Email a suggestion</a>
        </section>
        <section>
          <h2>Need a missing part now?</h2>
          <nuxt-link to="/setup/custom" class="btn btn--alt">Add a custom item</nuxt-link>
        </section>
      </div>
    </div>
    <Footer/>
  </div>
</template>

<script>
import Footer from "@/components/Footer.vue";

export default {
  transition: "page-alt",
  components: { Footer },
};
</script>
