<template>
  <div>
    <div class="alloy-page alloy-page--setup">
      <SetupUI/>
      <transition name="slide-in">
        <ShareModal v-if="getShowShareModel"/>
      </transition>
    </div>
    <ShareFooter/>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

import SetupUI from "@/components/setup/SetupUI.vue";
import ShareModal from "@/components/share/ShareModal.vue";
import ShareFooter from "@/components/share/ShareFooter.vue";

export default {
  transition: "page-alt",
  components: {
    SetupUI,
    ShareModal,
    ShareFooter
  },
  computed: {
    ...mapGetters({
      getShareURL: "setup/getShareURL",
      getShowShareModel: "setup/getShowShareModel"
    })
  },
  mounted() {
    const target = { path: this.$route.path, query: this.getShareURL };
    if (this.$router.resolve(target).route.fullPath !== this.$route.fullPath) {
      this.$router.replace(target);
    }
  }
};
</script>
