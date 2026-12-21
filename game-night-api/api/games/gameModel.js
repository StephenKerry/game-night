import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const GameSchema = new Schema({
  title: String,
  description: String,
  releaseDate: Date,
  genre: { type: String, enum: ["Party", "Shooter", "Racing", "Sports", "Survival", "Strategy"] },
  platform: { type: String, enum: ["PC", "PlayStation", "Xbox", "Switch"] },
  maxPlayers: Number,
  played: Boolean,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

export default mongoose.model('Game', GameSchema);