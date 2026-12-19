<template>
  <div class="alloy-items alloy-cards cta type-call-to-action" data-cta-type="cta--alt">
    <div id="banaan"></div>
    <div class="inner">
      <h3>Are you missing products?</h3>
      <p>Can't find your part? Add a custom item to your setup or suggest a product by email.</p>
      <nuxt-link to="/setup/custom" class="btn">Add custom item</nuxt-link>
      <nuxt-link to="/submit" class="btn btn--alt">Suggest a product</nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  // props: ['item'],
  name: "ToolsUsed",
  data() {
    return {
      title: "ToolsUsed",
      tools: this.$store.state.default.toolsUsed
    };
  }, // End data
  methods: {
    imageLink: function(image) {
      return require(`~/assets/images/ToolsUsed/${image}`);
    }
  }
};
</script>

<style lang="scss" scoped>
@import "~/assets/css/common/_variables.scss";
.type-call-to-action {
  background-color: $brand-one-lighten;
  color: $brand-light;
  .inner {
    padding: $base-margin;
  }
  p {
    font-size: 0.9rem;
    line-height: 1.4em;
  }
  .btn {
    background-color: darken($brand-one-lighten, 10%);
    border-color: darken($brand-one-lighten, 10%);
  }
}
</style>