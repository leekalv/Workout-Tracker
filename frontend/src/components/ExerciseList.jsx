import { useState, useEffect } from 'react';
import ExerciseRow from "./ExerciseRow";

function ExerciseList({ setExerciseToEdit }) {
    const [exercises, setExercises] = useState([]);

    // on load, fetch the exercises
    useEffect(() => {
        const fetchExercises = async() => {
            const response = await fetch('/exercises');
            const data = await response.json();
            setExercises(data);
        }
        fetchExercises();
    }, []);
    
    const handleDelete = async (id) => {
        const response = await fetch(`/exercises/${id}`, { method: 'DELETE' });
        if (response.status === 204) {
            setExercises(exercises.filter(e => e._id !== id));
        }
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Reps</th>
                    <th>Weight</th>
                    <th>Unit</th>
                    <th>Date</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {exercises.map(exercise => (
                    <ExerciseRow
                    key = {exercise._id}
                    exercise = {exercise}
                    onDelete = {handleDelete}
                    setExerciseToEdit = {setExerciseToEdit}
                    />
                ))}
            </tbody>
        </table>
    );
}

export default ExerciseList;