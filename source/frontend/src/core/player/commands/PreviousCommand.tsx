import type { Command } from "./Command";
import { Player, player } from "../Player";

export class PreviousCommand implements Command {
  private player: Player;

  constructor(player: Player) {
    this.player = player;
  }

  execute(): void {
    this.player.previous();
  }
}
