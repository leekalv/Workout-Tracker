/**
 Kalvin Lee
 */
import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercises_model.mjs';

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

await exercises.connect();
app.listen(PORT, async () => {
    console.log(`Server listening on port ${PORT}...`);
});

app.post('/exercises', asyncHandler(async(req, res) => {
    // Validate body
    if (!exercises.isValidBody(req.body)) {
        return res.status(400).json({Error: "Invalid request"});
    }
    // If body is valid, destructure so each property can be added
    const {name, reps, weight, unit, date} = req.body;
    //create document in mongoDB
    const created = await exercises.createExercise(name,reps, weight, unit, date);
    // send back the created document with correct status code
    res.status(201).json(created);
}))

app.get('/exercises', asyncHandler(async (req, res) => {
    const all = await exercises.getExercises();
    res.status(200).json(all)
}))

app.get('/exercises/:_id', asyncHandler(async(req, res) => {
    const found = await exercises.findExerciseById(req.params._id);
    if (found === null) {
        return res.status(404).json({ Error: "Not found"});
    }
    res.status(200).json(found);
}))

app.put('/exercises/:_id', asyncHandler(async(req,res) => {
    // check if body is valid
    if (!exercises.isValidBody(req.body)) {
        return res.status(400).json({ Error: "Invalid request" });
    }
    const {name, reps, weight , unit, date } = req.body;
    const updated = await exercises.updateExercise(req.params._id, name, reps, weight, unit, date);

    // check for existence
    if (updated === null) {
        return res.status(404).json({ Error: "Not found" });
    }

    res.status(200).json(updated);
}))

app.delete('/exercises/:_id', asyncHandler(async (req, res) => {
    const deleted = await exercises.deleteExercise(req.params._id);
    if (deleted === null) {
        return res.status(404).json({ Error: "Not found" });
    }
    // status 204 does not send a body. only status code
    res.status(204).send()
}))