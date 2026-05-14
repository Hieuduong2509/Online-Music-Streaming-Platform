import type { Song } from "../../assets/dummyDB";
import type { IPlayerState } from "./IPlayerState";
import type { Player } from "./Player";
import { PlayingState } from "./PlayingState";

export class StoppedState implements IPlayerState {
  name = "stopped" as const;

  play(player: Player, song?: Song): void {
    player.handleLoadAndPlay(song || player.getPlaylist()[0]);
    player.changeState(new PlayingState());
  }

  pause(player: Player): void {
    // No-op: cannot pause when stopped
  }

  stop(player: Player): void {
    const audio = player.getAudioElement();
    audio.pause();
    audio.currentTime = 0;
    audio.src = "";

    player.clearCurrentSong();
  }
  next(player: Player): void {
    player.handleNavigate(1);
  }

  previous(player: Player): void {
    player.handleNavigate(-1);
  }
}
