import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function AddExercise() {

    const navigate = useNavigate();

    // Text input for name, reps, weight, date
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [date, setDate] = useState('');

    // Select input for unit
    const [unit, setUnit] = useState('kgs');

    const handleSubmit = async() => {
        const response = await fetch('/exercises', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    reps: Number(reps),
                    weight: Number(weight),
                    unit, 
                    date
                })
            });
            if (response.status === 201) {
                alert('Exercise created successfully!');
            } else {
                alert('Failed to create exercise.');
            }
            navigate('/');
    };
    return (
        <div>
            <h2>Add Exercise</h2>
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

export default AddExercise;