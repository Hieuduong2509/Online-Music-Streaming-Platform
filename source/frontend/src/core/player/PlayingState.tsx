import type { Song } from "../../assets/dummyDB";
import type { IPlayerState } from "./IPlayerState";
import { PausedState } from "./PausedState";
import type { Player } from "./Player";
import { StoppedState } from "./StoppedState";

export class PlayingState implements IPlayerState {
  name = "playing" as const;

  play(player: Player, song?: Song): void {
    if (song && String(song.id) !== String(player.getCurrentSong()?.id)) {
      player.handleLoadAndPlay(song);
    } else {
      player.getAudioElement().currentTime = 0;
    }
  }

  pause(player: Player): void {
    player.getAudioElement().pause();
    player.changeState(new PausedState());
  }

  stop(player: Player): void {
    player.getAudioElement().pause();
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
