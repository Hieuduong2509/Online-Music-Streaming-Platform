import type { Song } from "../../assets/dummyDB";
import type { Player } from "./Player";

export interface IPlayerState {
  name: "playing" | "paused" | "stopped";
  play(player: Player, song?: Song): void;
  pause(player: Player): void;
  stop(player: Player): void;
  next(player: Player): void;
  previous(player: Player): void;
}
