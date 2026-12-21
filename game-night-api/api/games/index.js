import express from 'express';
import Game from './gameModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line


router.get('/', async (req, res) => {
    const games = await Game.find({ userId: `${req.user._id}`});
    res.status(200).json(games);
});


router.post('/', asyncHandler(async (req, res) => {
    const newGame = req.body;
    newGame.userId = req.user._id;
    const game = await Game(newGame).save();
    res.status(201).json(game);
}));


router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Game.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Game Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
});


router.delete('/:id', async (req, res) => {
    const result = await Game.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
});

export default router;