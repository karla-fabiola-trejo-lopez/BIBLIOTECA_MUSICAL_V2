import store from "../redux/store";

describe("store", () => {
  it("expone el estado inicial con library y search", () => {
    expect(store.getState()).toEqual({
      library: { songs: [] },
      search: { results: [], loading: false, error: null },
    });
  });
});
