<template>
  <div class="alloy-page alloy-page--type">
    <div>
      <div class="alloy-select-flexbox">
        <div class="inner">
          <div v-if="query" class="alloy-result-info">
            {{ matches.length }} {{ matches.length === 1 ? "result" : "results" }} for “{{ query }}”
          </div>
          <transition-group name="slide-in" tag="div" class="transition-card">
            <Item v-for="item in visible" :key="item.id" :item="item"/>
          </transition-group>
        </div>
      </div>
      <NothingFound v-if="!matches.length"/>
      <button v-else-if="moreResults" class="centered" @click="loadMore">Load more</button>
      <NoMoreResults v-else/>
    </div>
  </div>
</template>

<script>
import Item from "@/components/setup/Item.vue";
import NothingFound from "@/components/setup/empty-state/NothingFound.vue";
import NoMoreResults from "@/components/default/NoMoreResults.vue";
import { asSetupItem, products, searchProducts } from "@/assets/catalog";

const pageSize = 20;

export default {
  name: "ProductList",
  components: { Item, NothingFound, NoMoreResults },
  validate({ params }) {
    return products(params.type).length > 0;
  },
  data() {
    return { limit: pageSize, ready: false };
  },
  computed: {
    type() {
      return this.$route.params.type;
    },
    query() {
      // Static search pages hydrate before applying the visitor's query.
      const q = this.$route.query.q;
      return this.ready && typeof q === "string" ? q.trim() : "";
    },
    matches() {
      return this.query ? searchProducts(this.type, this.query) : products(this.type);
    },
    visible() {
      return this.matches.slice(0, this.limit).map(p => asSetupItem(this.type, p));
    },
    moreResults() {
      return this.matches.length > this.limit;
    },
  },
  watch: {
    "$route.fullPath": "resetList",
  },
  mounted() {
    this.ready = true;
    this.resetList();
    window.addEventListener("scroll", this.onScroll);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
  },
  methods: {
    resetList() {
      this.limit = pageSize;
      this.$store.commit("items/setSearch", { itemType: this.type, searchTerm: this.query });
    },
    loadMore() {
      this.limit += pageSize;
    },
    onScroll() {
      if (this.moreResults && window.scrollY + window.innerHeight + 200 >= document.documentElement.scrollHeight) {
        this.loadMore();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~/assets/css/common/_variables.scss";
.alloy-result-info {
  flex-basis: 100%;
  color: $brand-one;
  position: relative;
  background-color: $brand-light;
  padding: 0.5rem $base-margin;
  text-align: center;
}
</style>
