import type { Song } from "../../assets/dummyDB";
import type { IPlayerState } from "./IPlayerState";
import type { Player } from "./Player";
import { PlayingState } from "./PlayingState";
import { StoppedState } from "./StoppedState";

export class PausedState implements IPlayerState {
  name = "paused" as const;

  play(player: Player, song?: Song): void {
    if (song && String(song.id) !== String(player.getCurrentSong()?.id)) {
      player.handleLoadAndPlay(song);
    } else {
      player.getAudioElement().play();
    }
    player.changeState(new PlayingState());
  }

  pause(player: Player): void {
    // No-op: already paused, nothing to do
  }

  stop(player: Player): void {
    player.getAudioElement().currentTime = 0;
    player.changeState(new StoppedState());
  }

  next(player: Player): void {
    player.handleNavigate(1);
  }

  previous(player: Player): void {
    player.handleNavigate(-1);
  }
}
