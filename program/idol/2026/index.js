import { Idol } from "../index.js";

const game = new Idol(2026, 0);

game.contestant("Armin");
game.contestant("Bligh");
game.contestant("Darya");
game.contestant("Ella");
game.contestant("Elliot");
game.contestant("Felicia");
game.contestant("Laban");
game.contestant("Liam");
game.contestant("Moa");
game.contestant("My");
game.contestant("Neville");
game.contestant("Saga");
game.contestant("Shanaya");
game.contestant("Theo");
game.contestant("Vilhelm");
game.contestant("Ville");

game.badge = "live";

game.eliminate("My", "Elliot", "Moa", "Liam");
game.eliminate("Theo", "Armin");
game.eliminate("Vilhelm", "Felicia");
game.eliminate("Ella", "Shanaya");
game.eliminate("Neville");
game.eliminate("Laban", "Ville");
game.eliminate("Saga");
game.eliminate("Bligh");
game.win("Darya");

export { game };
