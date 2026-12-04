import { Forradarna } from "../index.js";

const game = new Forradarna(2026, 2, "Höst");

const traitor = "🎭";

game.contestant("Bathina");
game.contestant("Caroline");
game.contestant("Daniela");
game.contestant("David");
game.contestant("Erik");
game.contestant("Fontana");
game.contestant("Hanna");
game.contestant("Jessica", traitor);
game.contestant("Johan", traitor);
game.contestant("Klara");
game.contestant("Lasse", traitor);
game.contestant("Melina");
game.contestant("Minna");
game.contestant("Mohamed");
game.contestant("Niklas");
game.contestant("Robin", traitor);
game.contestant("Roy");
game.contestant("Silvana");
game.contestant("Tim");
game.contestant("Tina");
game.contestant("Yousif");

game.badge = "live";

game.eliminate("Melina").reason("MURDER");
game.eliminate("Erik");
game.eliminate("David").reason("MURDER");
game.eliminate("Bathina");
game.eliminate("Silvana").reason("MURDER");
game.eliminate("Caroline");
game.eliminate("Robin");
game.eliminate("Tina").reason("MURDER");
game.eliminate("Hanna");
game.eliminate("Yousif").reason("MURDER");
game.eliminate("Minna");

export { game };
