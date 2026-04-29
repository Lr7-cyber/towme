function Login() {
  return (
    <div className="h-screen bg-black flex flex-col justify-center items-center px-6 text-white">
      
      <h1 className="text-5xl font-bold mb-2">
        TowMe 🚚
      </h1>

      <p className="text-gray-400 mb-10">
        Fast Tow Anywhere
      </p>

      <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-lg">
        
        <h2 className="text-black text-2xl font-bold mb-4 text-center">
          Login
        </h2>

        <input
          type="text"
          placeholder="Enter Mobile Number"
          className="w-full p-4 rounded-xl border border-gray-300 text-black outline-none"
        />

        <button
          className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl font-bold"
          onClick={() => (window.location.href = "/register")}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default Login;