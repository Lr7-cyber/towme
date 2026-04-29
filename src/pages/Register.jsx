import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-black flex flex-col justify-center items-center px-6 text-white">
      
      <h1 className="text-4xl font-bold mb-2">Complete Profile</h1>
      <p className="text-gray-400 mb-8">Tell us about yourself</p>

      <div className="w-full max-w-sm bg-white rounded-2xl p-6">
        
        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 border rounded-lg mb-4 text-black"
        />

        <input
          type="date"
          className="w-full p-3 border rounded-lg mb-4 text-black"
        />

        <select className="w-full p-3 border rounded-lg mb-4 text-black">
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <button
          className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold"
          onClick={() => navigate("/booking")}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default Register;