<template>
  <div class="alloy-setup">
    <div class="inner">
      <ItemSetup v-for="item in getSetupCurrent" :key="item.id" :item="item"/>
      <div v-if="!getIfCustomItem" class="advanced-info">
        <span>
          <strong>Looking for more items?</strong> Such as brackets, bearings or a second pair of trucks (maybe even a third... weirdo)?
        </span>
      </div>
      <ItemAdd/>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { products, asSetupItem } from "@/assets/catalog";
import ItemSetup from "@/components/setup/ItemSetup.vue";
import ItemAdd from "@/components/setup/ItemAdd.vue";

export default {
  name: "SetupUI",
  components: { ItemSetup, ItemAdd },
  computed: {
    ...mapGetters({
      getSetupCurrent: "setup/getSetupCurrent",
      getSetupNotEdited: "setup/getSetupNotEdited",
      getIfCustomItem: "setup/getIfCustomItem",
    }),
  },
  mounted() {
    if (!this.getSetupNotEdited) return;
    const query = this.$route.query;
    for (const [type, value] of Object.entries(query)) {
      if (!value || typeof value !== "string") continue;
      if (type === "name") {
        this.$store.commit("name/setName", value);
      } else if (/^custom[0-9]*$/.test(type)) {
        const [custom, title, location] = value.split("~");
        if (!title) continue;
        this.$store.commit("setup/setupAdd", {
          view: "simple", id: type, type, custom, title, location, slug: value,
        });
      } else {
        const product = products(type).find(p => p.slug === value);
        if (product) this.$store.commit("setup/setupAdd", asSetupItem(type, product));
      }
    }
  },
};
</script>
<style lang="scss" scoped>
@import "~/assets/css/common/_variables.scss";

.advanced-info {
  display: grid;
  grid-column: span 2;
  // grid-auto-rows: minmax(min-content, max-content);

  justify-items: center;
  align-items: center;
  color: $brand-light;
  span {
    font-size: 0.8rem;
    line-height: 1rem;
  }
}
</style>
