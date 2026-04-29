import Employee from './pages/Employee.jsx';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Employee System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Backend: localhost:5000</span>
            </div>
          </div>
        </div>
      </nav>
      <main className="pt-4">
        <Employee />
      </main>
    </div>
  );
}

export default App;

