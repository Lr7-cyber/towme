import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Booking() {
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState("");
  const [towType, setTowType] = useState("");

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Book Tow Truck</h1>

      <input
        type="text"
        placeholder="Pickup Location"
        className="w-full p-4 rounded-lg text-black mb-4"
      />

      <input
        type="text"
        placeholder="Drop Location"
        className="w-full p-4 rounded-lg text-black mb-6"
      />

      <h2 className="text-xl mb-3">Select Vehicle</h2>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {["Bike", "Car", "SUV", "Truck"].map((item) => (
          <button
            key={item}
            onClick={() => setVehicle(item)}
            className={`p-3 rounded-lg ${
              vehicle === item ? "bg-orange-500" : "bg-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <h2 className="text-xl mb-3">Select Tow Type</h2>

      <div className="grid grid-cols-1 gap-3 mb-6">
        {["Full Tow", "Half Tow", "Container"].map((item) => (
          <button
            key={item}
            onClick={() => setTowType(item)}
            className={`p-3 rounded-lg ${
              towType === item ? "bg-orange-500" : "bg-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate("/finding")}
        className="w-full bg-orange-500 py-4 rounded-xl font-bold"
      >
        Find Tow Truck
      </button>
    </div>
  );
}

export default Booking;