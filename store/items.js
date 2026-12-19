export const state = () => ({
  types: ["Bearings", "Bushings", "Brackets", "Trucks", "Wheels"],
  search: { decks: "", trucks: "", wheels: "" },
});

export const mutations = {
  setSearch(state, { itemType, searchTerm }) {
    state.search[itemType] = searchTerm;
  },
};

export const getters = {
  getSearch: state => itemType => state.search[itemType],
};
