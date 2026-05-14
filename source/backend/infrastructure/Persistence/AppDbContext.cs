using Microsoft.EntityFrameworkCore;
using Chillify.Application.Models;
using application.models;

namespace Chillify.Infrastructure.Persistence;

public class AppDbContext : DbContext
{

    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;
    public DbSet<Song> Songs { get; set; } = null!;
    public DbSet<Playlist> Playlists { get; set; } = null!;
    public DbSet<PlaylistSong> PlaylistSongs { get; set; } = null!;
    public DbSet<SongPlayHistory> SongPlayHistories { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<PlaylistSong>()
        .HasKey(ps => new { ps.PlaylistId, ps.SongId });
        modelBuilder.Entity<User>().ToTable("users");
        modelBuilder.Entity<Song>().ToTable("songs");
        modelBuilder.Entity<Playlist>().ToTable("playlists");
        modelBuilder.Entity<PlaylistSong>().ToTable("playlist_songs");
        modelBuilder.Entity<SongPlayHistory>().ToTable("song_play_history");

        modelBuilder.Entity<Playlist>(entity =>
        {
            entity.Property(p => p.PlaylistType)
                .HasColumnName("playlist_type")
                .HasConversion(
                    v => v.ToString().ToUpper(),
                    v => (PlaylistType)Enum.Parse(typeof(PlaylistType), v, true)
                );
        });

        modelBuilder.Entity<PlaylistSong>(entity =>
        {
            entity.HasIndex(ps => new { ps.PlaylistId, ps.SongId }).IsUnique();
            entity.HasIndex(ps => new { ps.PlaylistId, ps.Position }).IsUnique();
        });

        modelBuilder.Entity<Playlist>()
            .HasOne<User>()
            .WithMany()
            .HasForeignKey(p => p.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<PlaylistSong>()
            .HasOne(ps => ps.Song)
            .WithMany()
            .HasForeignKey(ps => ps.SongId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<SongPlayHistory>(entity =>
        {
            entity.HasOne<Song>()
                .WithMany()
                .HasForeignKey(sph => sph.SongId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne<User>()
                .WithMany()
                .HasForeignKey(sph => sph.UserId)
                .OnDelete(DeleteBehavior.SetNull); 
        });

        // ======= SEED DATA (DUMMY) =======

        var userId = Guid.Parse("11111111-1111-1111-1111-111111111111");
        var song1Id = Guid.Parse("22222222-2222-2222-2222-222222222222");
        var song2Id = Guid.Parse("33333333-3333-3333-3333-333333333333");
        var playlistId = Guid.Parse("44444444-4444-4444-4444-444444444444");

        // USER
        modelBuilder.Entity<User>().HasData(
            new User
            {
                UserId = userId,
                FullName = "Teacher Account",
                Email = "teacher@chillify.com",
                PhoneNumber = "0123456789",
                PasswordHash = "$2a$11$rs79aiac9HOKYgVxwKS//.nyIzSXHDEyJj8hq4vc3aoFKQBNop/iy", 
                CreatedAt = new DateTime(2024, 1, 1),
                UpdatedAt = new DateTime(2024, 1, 1)
            }
        );

        // SONG
        modelBuilder.Entity<Song>().HasData(
            new Song
            {
                SongId = song1Id,
                JamendoTrackId = "172",
                Name = "Je Vomis Comme Je Chante",
                AudioUrl = "https://prod-1.storage.jamendo.com/?trackid=172&format=mp32",
                Duration = 177,
                SongImage = "https://usercontent.jamendo.com?type=album&id=24&width=300&trackid=172",
                ReleaseDate = new DateTime(2024, 12, 17),
                ArtistName = "TriFace",
                PlayCount = 0,
                CreatedAt = new DateTime(2026, 3, 20)
            },
            new Song
            {
                SongId = song2Id,
                JamendoTrackId = "169",
                Name = "Trio HxC",
                AudioUrl = "https://prod-1.storage.jamendo.com/?trackid=169&format=mp32",
                Duration = 101,
                SongImage = "https://usercontent.jamendo.com?type=album&id=24&width=300&trackid=169",
                ReleaseDate = new DateTime(2024, 12, 17),
                ArtistName = "TriFace",
                PlayCount = 0,
                CreatedAt = new DateTime(2026, 3, 20)
            }
        );

        // PLAYLIST
        modelBuilder.Entity<Playlist>().HasData(
            new Playlist
            {
                Id = playlistId,
                UserId = userId,
                PlaylistName = "Liked Songs",
                Description = "Your liked songs playlist",
                PlaylistType = PlaylistType.Liked,
                CreatedAt = new DateTime(2024, 1, 1),
                UpdatedAt = new DateTime(2024, 1, 1)
            }
        );

        // PLAYLIST SONG
        modelBuilder.Entity<PlaylistSong>().HasData(
            new
            {
                PlaylistId = playlistId,
                SongId = song1Id,
                Position = 1,
                AddedAt = new DateTime(2024, 1, 1)
            },
            new
            {
                PlaylistId = playlistId,
                SongId = song2Id,
                Position = 2,
                AddedAt = new DateTime(2024, 1, 1)
            }
        );

        // PLAY HISTORY
        modelBuilder.Entity<SongPlayHistory>().HasData(
            new SongPlayHistory
            {
                Id = Guid.Parse("55555555-5555-5555-5555-555555555555"),
                SongId = song1Id,
                UserId = userId,
                PlayedAt = new DateTime(2024, 1, 1)
            }
        );
    }
}