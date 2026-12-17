jest.mock("../../utils/pokemonImages", () => ({
  images: {},
  defaultImages: {},
}));

import { PokemonSlice } from "./PokemonSlice";
import { getUserPokemons } from "../reducers/getUserPokemons";
import { removePokemonFromUserList } from "../reducers/removePokemonFromUserList";

describe("PokemonSlice - removePokemonFromUserList", () => {
  const added = [
    { id: 94, name: "gengar", firebaseId: "doc-1", types: [], image: "" },
    { id: 25, name: "pikachu", firebaseId: "doc-2", types: [], image: "" },
  ];

  const remove = (state: ReturnType<typeof PokemonSlice.reducer>, id: string) =>
    PokemonSlice.reducer(
      state,
      removePokemonFromUserList.fulfilled({ id }, "req", { id })
    );

  it("removes only the requested pokemon", () => {
    let state = PokemonSlice.reducer(
      PokemonSlice.getInitialState(),
      getUserPokemons.fulfilled(added, "req")
    );
    state = remove(state, "doc-1");
    expect(state.userPokemons).toHaveLength(1);
    expect(state.userPokemons[0].name).toBe("pikachu");
  });

  it("keeps the list untouched when the id does not match", () => {
    let state = PokemonSlice.reducer(
      PokemonSlice.getInitialState(),
      getUserPokemons.fulfilled(added, "req")
    );
    state = remove(state, "unknown");
    expect(state.userPokemons).toHaveLength(2);
  });
});
