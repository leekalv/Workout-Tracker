import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

function ExerciseRow({ exercise, onDelete, setExerciseToEdit }) {
    const navigate = useNavigate()
    const handleEdit = () => {
        setExerciseToEdit(exercise);
        navigate('/edit');
    }

    return (
        <tr> 
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.unit}</td>
            <td>{exercise.date}</td>
            <td> <FaEdit onClick={handleEdit} /> </td>
            <td><FaTrash onClick={() => onDelete(exercise._id)} /> </td>
        </tr>
    )
}

export default ExerciseRow

