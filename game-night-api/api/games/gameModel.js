import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const GameSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  releaseDate: Date,
  genre: { type: String, enum: ["Party", "Shooter", "Racing", "Sports", "Survival", "Strategy"], required: true },
  platform: { type: String, enum: ["PC", "PlayStation", "Xbox", "Switch"], required: true },
  maxPlayers: Number,
  played: { type: Boolean, default: false },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

// A game must already be released before you can add it to a game night i did this because it wouldnt make sense otherwise and adding validators is in the spec for excellent
const releaseDateValidator = (date) => {
  return date <= new Date();
};

// the max amount players ins game must be 1-100
const maxPlayersValidator = (players) => {
  return Number.isInteger(players) && players >= 1 && players <= 100;
};

GameSchema.path("releaseDate").validate(releaseDateValidator, "Release date can't be in the future");
GameSchema.path("maxPlayers").validate(maxPlayersValidator, "Max players must be a whole number from 1 to 100");

export default mongoose.model('Game', GameSchema);