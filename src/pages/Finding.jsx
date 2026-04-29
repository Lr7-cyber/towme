import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Finding() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/fare");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen bg-black text-white flex flex-col justify-center items-center">
      
      <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6"></div>

      <h1 className="text-2xl font-bold">
        Finding Nearby Tow Truck...
      </h1>

      <p className="text-gray-400 mt-2">
        Please wait while we assign driver
      </p>
    </div>
  );
}

export default Finding;