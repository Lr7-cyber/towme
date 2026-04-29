function Confirmed() {
  return (
    <div className="h-screen bg-black text-white flex flex-col justify-center items-center px-6">
      
      <div className="text-6xl mb-6">✅</div>

      <h1 className="text-3xl font-bold mb-4">
        Booking Confirmed
      </h1>

      <p className="text-gray-400 text-center mb-6">
        Your tow truck is on the way.
        Driver will reach shortly.
      </p>

      <div className="bg-gray-800 p-5 rounded-2xl w-full max-w-sm">
        <p>Driver: Rahul Sharma</p>
        <p>Truck: MH04AB1234</p>
        <p>Contact: +91 9876543210</p>
      </div>
    </div>
  );
}

export default Confirmed;