import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EditExercise({ exerciseToEdit }) {

    const navigate = useNavigate();

    // initialize values to exerciseToEdit properties (not destructured)
    const [name, setName] = useState(exerciseToEdit.name);
    const [reps, setReps] = useState(exerciseToEdit.reps);
    const [weight, setWeight] = useState(exerciseToEdit.weight);
    const [unit, setUnit] = useState(exerciseToEdit.unit);
    const [date, setDate] = useState(exerciseToEdit.date);

    // if the user navigates to /edit directly and exerciseToEdit is null, this could throw an error
    if (!exerciseToEdit) {
        navigate('/');
        return null;
    }

    const handleSubmit = async() => {
        const response = await fetch(`/exercises/${exerciseToEdit._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    reps: Number(reps),
                    weight: Number(weight),
                    unit, 
                    date
                })
            });
            if (response.status === 200) {
                alert('Exercise updated successfully!');
            } else {
                alert('Failed to update exercise.');
            }
            navigate('/');
    };
    return (
        <div>
            <h2>Edit Exercise</h2>
            <form>
                <label>Name</label>
                <input type="text" value={name} onChange={e=> setName(e.target.value)}></input>
                <label>Reps</label>
                <input type="number" value={reps} onChange={e=> setReps(e.target.value)}></input>
                <label>Weight</label>
                <input type="number" value={weight} onChange={e=> setWeight(e.target.value)}></input>
                <label>Unit</label>
                <select value={unit} onChange={e => setUnit(e.target.value)}>
                    <option value="kgs">kgs</option>
                    <option value="lbs">lbs</option>
                </select>
                <label>Date</label>
                <input type="text" value={date} onChange={e=> setDate(e.target.value)}></input>
                <button type="button" onClick={handleSubmit}>Save</button>
            </form>
        </div>
    )
}

export default EditExercise