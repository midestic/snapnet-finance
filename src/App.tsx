import Home from "./pages/Home";
import Navbar from "./static/Navbar";

function App() {
  return (
    <div className="bg-[#101010] max-w-[1920px] mx-auto">
      <div className="flex justify-end items-start max-md:hidden">
        <img src="/images/topright.png" alt="" />
      </div>
      <div className=" max-md:px-[10px] max-md:py-[20px] px-[100px] py-[50px] flex justify-center items-center ">
        <div className="bg-[#1D1D1D] max-md:px-[20px] px-[159px] py-[40px]   rounded-[20px] w-[100%] ">
          <Navbar />
          <Home />
        </div>
      </div>
    </div>
  );
}

export default App;
