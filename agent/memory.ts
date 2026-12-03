import { defineMemory } from "eve/memory";
import { byPrincipal } from "eve/memory/scope";
import { fileMemory } from "eve/memory/file";

export default defineMemory({
  description: "The user's study goals and learning preferences they asked Study Buddy to remember.",
  provider: fileMemory(),
  scope: byPrincipal,
});
