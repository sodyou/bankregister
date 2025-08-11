import 'bootstrap/dist/css/bootstrap.min.css'; // Correct import of Bootstrap CSS
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RegistrationForm from './Form'; // Ensure the form component is correctly imported
import DashboardPage from './DashboardPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path='/' element={<RegistrationForm />} /> {/* Render the RegistrationForm component */}
          <Route path='/DashboardPage' element={<DashboardPage />} /> {/* Render the RegistrationForm component */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
