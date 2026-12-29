/**
 Kalvin Lee
 */
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';

let connection = undefined;

/**
 * This function connects to the MongoDB server and to the database
 *  'exercise_db' in that server.
 */
async function connect(){
    try{
        connection = await mongoose.connect(process.env.MONGODB_CONNECT_STRING, 
                {dbName: EXERCISE_DB_NAME});
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

// Schema
const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    reps: { type: Number, required: true },
    weight: { type: Number, required: true },
    unit: { type: String, required: true },
    date: { type: String, required: true },
});

const Exercise = mongoose.model('Exercise', exerciseSchema)

// createExercise (POST) to create a new exercise entry
async function createExercise(name, reps, weight, unit, date) {
    const newExercise = new Exercise({ name, reps, weight, unit, date });
    return newExercise.save();
}

// getExercises (GET). Find every document in the collection
async function getExercises() {
    return Exercise.find({})
}

// findExerciseById (GET by ID). Pass an ID to find the exact document
async function findExerciseById(id) {
    return Exercise.findById(id);
}

// updateExercise (PUT). Find the document by ID and replace the property. Third argument tells mongoose to return updated document in response
async function updateExercise(id, name, reps, weight, unit, date) {
    return Exercise.findByIdAndUpdate(
        id,
        {name, reps, weight, unit, date},
        {new: true}
    );
}

//deleteExercise (DELETE)
async function deleteExercise(id) {
    return Exercise.findByIdAndDelete(id);
}

// Validate date
function isDateValid(date) {
    const format = /^\d\d-\d\d-\d\d$/;
    return format.test(date);
}

// Validate body
function isValidBody(body) {
    const allowed = ['name', 'reps', 'weight', 'unit', 'date'];
    const keys = Object.keys(body);

    if (keys.length !== 5)
        return false;
    if (!allowed.every(k => keys.includes(k)))
        return false;

    const {name, reps, weight, unit, date} = body;

    if (typeof name !== 'string' || name.length === 0)
        return false;
    if (!Number.isInteger(reps) || reps <= 0)
        return false;
    if (!Number.isInteger(weight) || weight <= 0)
        return false;
    if (unit !== 'kgs' && unit !== 'lbs')
        return false;
    if (!isDateValid(date))
        return false;
    return true;
}
export { connect, isValidBody, createExercise, getExercises, findExerciseById, updateExercise, deleteExercise };