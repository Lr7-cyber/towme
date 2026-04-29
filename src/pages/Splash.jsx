import { useEffect } from "react";

function Splash() {
  useEffect(() => {
    setTimeout(() => {
      window.location.href = "/login";
    }, 3000);
  }, []);

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-orange-500 text-white">
      <h1 className="text-4xl font-bold">TowMe 🚚</h1>
      <p className="mt-2 text-lg">Fast Tow, Anywhere</p>
    </div>
  );
}

export default Splash;