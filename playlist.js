// t
// Constructor function to make new Playlist
function Playlist(name) {
  // "this" creates new properties for each new playlist made
  this.name = name;         // Name of the playlist
  this.songs = [];          // Empty array that will store song titles
  this.currentSong = null;  // Nothing playing yet when it starts
}

// Adds song to the playlist
Playlist.prototype.addSong = function(songTitle) {
  // "this" refers to the playlist that is calling addSong
  // It pushes the song title into the songs array
  this.songs.push(songTitle);
  console.log(songTitle, "was added to", this.name);
};

// Plays the first song in the list
Playlist.prototype.playFirst = function() {
  // Checks that there is at least one song
  if (this.songs.length > 0) {
    // "this" connects to the playlist’s data
    this.currentSong = this.songs[0]; // first song becomes current
    console.log("Now playing:", this.currentSong);
  } else {
    console.log("Playlist is empty.");
  }
};

// Skips the song to the next one
Playlist.prototype.skipSong = function() {
  // If there’s more than one song, remove the first and go to the next
  if (this.songs.length > 1) {
    this.songs.shift(); // removes the first song
    this.currentSong = this.songs[0]; // updates to the next
    console.log("Skipped! Now playing:", this.currentSong);
  } else {
    console.log("No more songs to skip.");
  }
};

// Lists all songs in the playlist
Playlist.prototype.listSongs = function() {
  // Shows the playlist name and songs inside
  console.log("Playlist:", this.name);
  console.log("Songs:", this.songs.join(", "));
};

// New method: shuffle the songs randomly
Playlist.prototype.shuffle = function() {
  // This loops backward through the array and swaps songs randomly
  for (let i = this.songs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    // Swap the songs at index i and j
    [this.songs[i], this.songs[j]] = [this.songs[j], this.songs[i]];
  }
  console.log("Songs shuffled!");
  console.log("New order:", this.songs.join(", "));
};

let myMix = new Playlist("My Chill Mix");

// Add songs to the playlist
myMix.addSong("Lofi Study");
myMix.addSong("Chillhop Beats");
myMix.addSong("Evening Jazz");

// Play the first song in the list
myMix.playFirst();

// Skip to the next song
myMix.skipSong();

// List all songs currently in the playlist
myMix.listSongs();

// New method
myMix.shuffle();

// Improvement suggestion
// Have an easy method that can shuffle songs randomly
