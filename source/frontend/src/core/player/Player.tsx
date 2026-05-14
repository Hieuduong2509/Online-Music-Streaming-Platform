import type { Song } from "../../assets/dummyDB";
import type { PlayerObserver } from "./PlayerObserver";
import type { PlaybackStrategy } from "./strategies/PlaybackStrategy";
import { NormalPlaybackStrategy } from "./strategies/NormalPlaybackStrategy";
import { ShufflePlaybackStrategy } from "./strategies/ShufflePlaybackStrategy";
import { RepeatOneStrategy } from "./strategies/RepeatOneStrategy";
import { apiRequest } from "../../api/api";
import { StoppedState } from "./StoppedState";
import type { IPlayerState } from "./IPlayerState";
import { PlayingState } from "./PlayingState";

export class Player {
  private state: IPlayerState = new StoppedState();

  private audio: HTMLAudioElement;
  private currentSong: Song | null = null;
  private currentTime = 0;
  private duration = 0;
  private volume = 0.7;
  private playlist: Song[] = [];
  private currentIndex: number = -1;
  private mode: "normal" | "shuffle" | "repeat" = "normal";

  private playbackStrategy: PlaybackStrategy = new NormalPlaybackStrategy();
  private observers: Set<PlayerObserver> = new Set();

  private hasCountedPlay: boolean = false;
  private isTransitioning: boolean = false;
  private sessionPlayCounts: Record<string, number> = {};

  constructor() {
    this.audio = new Audio();
    this.audio.volume = this.volume;
    this.audio.preload = "auto";
    this.setupAudioListeners();
  }

  public changeState(newState: IPlayerState) {
    this.state = newState;
    this.notifyStateChange();
  }

  public play(song?: Song) {
    this.state.play(this, song);
  }
  public pause() {
    this.state.pause(this);
  }
  public stop() {
    this.state.stop(this);
  }
  public next() {
    this.state.next(this);
  }
  public previous() {
    this.state.previous(this);
  }

  public getAudioElement() {
    return this.audio;
  }
  public getPlaylist() {
    return this.playlist;
  }
  public getCurrentSong() {
    return this.currentSong;
  }
  public getCurrentIndex() {
    return this.currentIndex;
  }
  public clearCurrentSong() {
    this.currentSong = null;
    this.currentTime = 0;
    this.duration = 0;
    this.currentIndex = -1;
    this.hasCountedPlay = false;
    this.isTransitioning = false;

    this.notifySongChange();
    this.notifyTimeChange();
  }
  public close() {
    this.audio.pause();
    this.audio.src = "";
    this.audio.load();

    this.state = new StoppedState();

    this.clearCurrentSong();

    this.notifyStateChange();
  }

  public handleLoadAndPlay(song: Song) {
    this.isTransitioning = false;

    if (!this.currentSong || String(this.currentSong.id) !== String(song.id)) {
      this.currentIndex = this.playlist.findIndex(
        (s) => String(s.id) === String(song.id),
      );
      this.currentSong = song;
      this.hasCountedPlay = false;

      const baseViews =
        (song as any).playCount || (song as any).songPlayHistories?.length || 0;
      const currentViews =
        this.sessionPlayCounts[song.id] !== undefined
          ? this.sessionPlayCounts[song.id]
          : baseViews;
      console.log(
        `[PLAY COUNT] Bắt đầu phát: ${song.title} | Lượt nghe đã có: ${currentViews}`,
      );

      const targetAudioUrl =
        (song as any).audioUrl || (song as any).audio || "";
      if (
        this.audio.src !== targetAudioUrl &&
        this.audio.src !== window.location.origin + targetAudioUrl
      ) {
        this.audio.src = targetAudioUrl;
        this.audio.load();
      }
      this.notifySongChange();
    } else {
      if (
        this.audio.currentTime >= this.audio.duration - 0.5 ||
        this.audio.ended
      ) {
        this.audio.currentTime = 0;
        this.hasCountedPlay = false;
      }
    }

    this.audio.play().catch(() => {});
  }

  public handleNavigate(direction: 1 | -1) {
    if (this.playlist.length === 0 || this.currentIndex < 0) {
      this.stop();
      return;
    }

    const nextIndex =
      direction === 1
        ? this.playbackStrategy.getNextIndex(this.currentIndex, this.playlist)
        : this.playbackStrategy.getPreviousIndex(
            this.currentIndex,
            this.playlist,
          );

    if (nextIndex < 0) {
      this.stop();
    } else {
      this.handleLoadAndPlay(this.playlist[nextIndex]);
      if (!(this.state instanceof PlayingState)) {
        this.changeState(new PlayingState());
      }
    }
  }

  private setupAudioListeners() {
    this.audio.addEventListener("timeupdate", () => {
      this.currentTime = this.audio.currentTime;
      this.notifyTimeChange();
      this.checkPlayCountLogic();

      if (this.duration > 0 && this.currentTime >= this.duration - 0.2) {
        if (!this.isTransitioning) {
          this.isTransitioning = true;
          this.next();
        }
      }
    });

    this.audio.addEventListener("loadedmetadata", () => {
      this.duration = this.audio.duration;
      this.notifyTimeChange();
    });

    this.audio.addEventListener("ended", () => {
      if (!this.isTransitioning) {
        this.isTransitioning = true;
        this.next();
      }
    });

    this.audio.addEventListener("play", () => {
      if (!(this.state instanceof PlayingState))
        this.changeState(new PlayingState());
    });
    this.audio.addEventListener("pause", () => {
      if (
        !(this.state instanceof StoppedState) &&
        !(this.state instanceof PlayingState === false)
      ) {
      }
    });
  }

  private checkPlayCountLogic() {
    if (this.duration > 0 && this.currentSong) {
      const halfDuration = this.duration / 2;
      if (this.currentTime >= halfDuration && !this.hasCountedPlay) {
        this.hasCountedPlay = true;
        this.increasePlayCount(this.currentSong.id);
      }
    }
  }

  private async increasePlayCount(songId: string) {
    if (!localStorage.getItem("token")) return;
    try {
      await apiRequest("player", `/songs/${songId}/played`, { method: "POST" });
      const baseViews = this.currentSong
        ? (this.currentSong as any).playCount ||
          (this.currentSong as any).songPlayHistories?.length ||
          0
        : 0;
      const currentViews =
        this.sessionPlayCounts[songId] !== undefined
          ? this.sessionPlayCounts[songId]
          : baseViews;
      this.sessionPlayCounts[songId] = currentViews + 1;
      console.log(`[API SUCCESS] View mới: ${this.sessionPlayCounts[songId]}`);
    } catch (error) {
      console.error(`[API LỖI]:`, error);
    }
  }

  public loadPlaylist(playlist: Song[]) {
    this.playlist = playlist;
    this.currentIndex = playlist.length > 0 ? 0 : -1;
  }

  public seek(time: number) {
    this.audio.currentTime = Math.max(0, Math.min(time, this.duration));
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(vol, 1));
    this.audio.volume = this.volume;
    this.notifyVolumeChange();
  }

  public setShuffleMode(isShuffle: boolean) {
    this.mode = isShuffle ? "shuffle" : "normal";
    this.playbackStrategy = isShuffle
      ? new ShufflePlaybackStrategy()
      : new NormalPlaybackStrategy();
  }

  public setRepeatOneMode(isRepeat: boolean) {
    this.mode = isRepeat ? "repeat" : "normal";
    this.playbackStrategy = isRepeat
      ? new RepeatOneStrategy()
      : new NormalPlaybackStrategy();
  }

  public subscribe(observer: PlayerObserver) {
    this.observers.add(observer);
    observer.onSongChange(this.currentSong);
    observer.onStateChange(this.state.name);
    observer.onTimeChange(this.currentTime, this.duration);
    observer.onVolumeChange?.(this.volume);
  }

  public unsubscribe(observer: PlayerObserver) {
    this.observers.delete(observer);
  }
  private notifySongChange() {
    this.observers.forEach((o) => o.onSongChange(this.currentSong));
  }
  private notifyStateChange() {
    this.observers.forEach((o) => o.onStateChange(this.state.name));
  }
  private notifyTimeChange() {
    this.observers.forEach((o) =>
      o.onTimeChange(this.currentTime, this.duration),
    );
  }
  private notifyVolumeChange() {
    this.observers.forEach((o) => o.onVolumeChange?.(this.volume));
  }
}

export const player = new Player();
