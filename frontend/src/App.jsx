import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// pages to import
import Navigation from './components/Navigation';
import ExerciseList from './components/ExerciseList';
import AddExercise from './components/AddExercise';
import EditExercise from './components/EditExercise';

function App() {
  // 

  const [exerciseToEdit, setExerciseToEdit] = useState(null);
  
  return (
    <>
      <header>
        <h1>Exercise Tracker</h1>
        <p>Track your workouts and monitor your progress</p>
      </header>

      <Navigation />

      <main>
        <Routes>
          <Route path="/" element={
            <ExerciseList setExerciseToEdit={setExerciseToEdit} />
          } />

          <Route path="/add" element={<AddExercise />} />

          <Route path="/edit" element={
            <EditExercise exerciseToEdit={exerciseToEdit} />
          } />
        </Routes>
      </main>
      <footer>
        <p>&copy; 2026 Kalvin Lee</p>
      </footer>
    </>
  )
  
}

export default App
