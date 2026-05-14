import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { player } from "../../core/player/Player";
import AddSongToPlaylistModal from "../../components/playlist/AddSongToPlaylistModal";
import { useSong } from "../../context/SongContext";
import { usePlaylist } from "../../context/PlaylistContext";

const SongDetail = () => {
  const { currentSong, getSongDetail, loading, songsByType } = useSong();
  const { likedSongIds, toggleLikeSong } = usePlaylist();

  const [isOpenAddModal, setIsOpenAddModal] = useState(false);
  const [selectedSong, setSelectedSong] = useState<any>(null);

  const upNextSongs = songsByType["trending"] || [];
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      getSongDetail(id);
    }
  }, [id]);

  if (loading) return <div className="text-white p-10">Loading...</div>;
  if (!currentSong)
    return <div className="text-white p-10">Song not found</div>;

  const song = currentSong;
  const isMainSongLiked = likedSongIds.includes(song.id);

  const handlePlay = () => {
    const playlistToPlay = [
      song,
      ...upNextSongs.filter((s: any) => s.id !== song.id),
    ];

    player.loadPlaylist(playlistToPlay);

    player.play(song);
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "--:--";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const formatYear = (date?: string) => {
    if (!date) return "Unknown";
    return new Date(date).getFullYear();
  };

  return (
    <>
      <div className="px-8 pt-10 pb-32 text-white bg-linear-to-b from-primary/5 to-transparent">
        <div className="flex flex-col md:flex-row md:items-end gap-10">
          <div className="relative group">
            <img
              className="w-48 h-48 md:w-64 md:h-64 rounded-xl bg-cover bg-center shadow-2xl transition-transform duration-300 group-hover:scale-[1.02] bg-gray-800"
              src={song.image}
              alt={song.title}
            />

            <div
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/20 rounded-xl cursor-pointer"
            >
              <span className="material-symbols-outlined text-white text-6xl">
                play_circle
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-6 pb-2">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Single
              </span>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                {song.title}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-400 text-sm">
                <span className="font-semibold text-white">{song.artist}</span>
                <span>•</span>
                <span>{formatYear(song.releaseDate)}</span>
                <span>•</span>
                <span>{formatDuration(song.duration)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                title="Play song"
                onClick={handlePlay}
                className="flex h-12 min-w-35 items-center justify-center gap-2 rounded-full bg-primary px-8 font-bold text-black shadow-lg shadow-primary/20 hover:bg-hover transition-all active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined fill-current">
                  play_arrow
                </span>
                Play
              </button>

              <button
                onClick={() => {
                  setSelectedSong((song as any).originalData || song);
                  setIsOpenAddModal(true);
                }}
                title="Add song to playlist"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#27313a] border border-[#3a4955] text-white hover:bg-[#3a4955] transition-all duration-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">add</span>
              </button>

              <button
                title={isMainSongLiked ? "Unlike this song" : "Like this song"}
                onClick={() => toggleLikeSong(song.id)}
                className={`flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer
                  ${isMainSongLiked ? "text-primary scale-110" : "text-gray-400 hover:text-primary"}`}
              >
                <span className={`material-symbols-outlined text-2xl`}>
                  favorite
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">Up Next</h2>
              {loading && (
                <div className="w-5 h-5 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
              )}
            </div>

            <button className="text-sm font-bold text-gray-400 hover:text-primary uppercase tracking-wider cursor-pointer">
              Show All
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {upNextSongs
              .filter((s) => s.id !== song.id)
              .slice(0, 3)
              .map((nextSong, index) => {
                const isNextSongLiked = likedSongIds.includes(nextSong.id);

                return (
                  <div
                    key={nextSong.id}
                    className="group flex items-center gap-4 rounded-xl p-3 hover:bg-[#19282E]/50 transition-colors cursor-pointer"
                  >
                    <div className="hidden lg:flex w-8 justify-center text-gray-400 group-hover:text-white">
                      {index + 1}
                    </div>

                    <img
                      className="h-12 w-12 rounded bg-cover bg-center shrink-0"
                      src={nextSong.image}
                      alt={nextSong.title}
                    />

                    <div
                      onClick={() => {
                        player.loadPlaylist(upNextSongs);
                        player.play(nextSong);
                      }}
                      className="flex flex-1 flex-col min-w-0"
                    >
                      <p className="text-sm font-bold text-white hover:text-primary transition-all duration-300 truncate">
                        {nextSong.title}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        {nextSong.artist}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSong(
                          (nextSong as any).originalData || nextSong,
                        );
                        setIsOpenAddModal(true);
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#27313a] border border-[#3a4955] text-white hover:bg-[#3a4955] transition-all duration-300 opacity-0 group-hover:opacity-100 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-xl">
                        add
                      </span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLikeSong(nextSong.id);
                      }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 cursor-pointer
                      ${isNextSongLiked ? "text-primary scale-110" : "text-gray-400 hover:text-primary"}`}
                    >
                      <span className="material-symbols-outlined text-xl">
                        favorite
                      </span>
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      <AddSongToPlaylistModal
        isOpen={isOpenAddModal}
        song={selectedSong}
        onClose={() => {
          setIsOpenAddModal(false);
          setSelectedSong(null);
        }}
      />
    </>
  );
};

export default SongDetail;
