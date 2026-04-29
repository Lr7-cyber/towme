import { useNavigate } from "react-router-dom";

function Fare() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      <h1 className="text-3xl font-bold mb-6">
        Driver Assigned 🚚
      </h1>

      <div className="bg-gray-800 p-5 rounded-2xl mb-6">
        <h2 className="text-xl font-bold">Driver Details</h2>
        <p className="mt-2">Name: Rahul Sharma</p>
        <p>Truck Number: MH04AB1234</p>
        <p>ETA: 12 mins</p>
      </div>

      <div className="bg-gray-800 p-5 rounded-2xl mb-6">
        <h2 className="text-xl font-bold">Fare Details</h2>
        <p className="mt-2">Base Fare: ₹800</p>
        <p>Service Fee: ₹200</p>
        <p className="text-orange-500 font-bold mt-2">
          Total: ₹1000
        </p>
      </div>

      <button
        onClick={() => navigate("/confirmed")}
        className="w-full bg-orange-500 py-4 rounded-xl font-bold"
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default Fare;