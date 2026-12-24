import express from 'express';
import Game from './gameModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's games
router.get('/', async (req, res) => {
    const games = await Game.find({ userId: `${req.user._id}`});
    res.status(200).json(games);
});

// Get the user's Tonight list
router.get('/tonight', async (req, res) => {
    res.status(200).json(req.user.tonight);
});

// Add a game to the Tonight list
router.post('/tonight', async (req, res) => {
    if (!req.user.tonight.includes(req.body.id)) {
        req.user.tonight.push(req.body.id);
        await req.user.save();
    }
    res.status(201).json(req.user.tonight);
});

// Replace the whole Tonight list (e.g. send [] to clear it)
router.put('/tonight', async (req, res) => {
    req.user.tonight = req.body.tonight;
    await req.user.save();
    res.status(200).json(req.user.tonight);
});

// Remove a game from the Tonight list
router.delete('/tonight/:id', async (req, res) => {
    req.user.tonight.pull(req.params.id);
    await req.user.save();
    res.status(200).json(req.user.tonight);
});

// Get game details
router.get('/:id', async (req, res) => {
    const game = await Game.findOne({ _id: req.params.id, userId: `${req.user._id}` });
    if (!game) {
        return res.status(404).json({ code: 404, msg: 'Game not found' });
    }
    res.status(200).json(game);
});

// method that creates a game
router.post('/', asyncHandler(async (req, res) => {
    const newGame = req.body;
    newGame.userId = req.user._id;
    const game = await Game(newGame).save();
    res.status(201).json(game);
}));

// Updates Game
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Game.updateOne({
        _id: req.params.id,
    }, req.body, { runValidators: true });
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Game Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
});

// delete Game
router.delete('/:id', async (req, res) => {
    const result = await Game.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        req.user.tonight.pull(req.params.id);
        await req.user.save();
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
});

export default router;