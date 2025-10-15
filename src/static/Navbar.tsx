export default function Navbar() {
  return (
    <div className="flex justify-between items-center">
      <div className="w-[20%] max-md:w-[30%] flex gap-[10px] ">
        <img className="w-[20px] h-[20px]" src="/icons/twitter.svg" alt="" />
        <img className="w-[20px] h-[20px]" src="/icons/facebook.svg" alt="" />
        <img className="w-[20px] h-[20px]" src="/icons/Vector.svg" alt="" />
      </div>
      <div className="w-[20%] max-md:w-[30%]">
        <img src="/icons/logo.svg" alt="" />
      </div>
      <div className="w-[20%] max-md:w-[30%] max-md:flex max-md:justify-end">
        {" "}
        <img src="/icons/toggle.svg" alt="" />
      </div>
    </div>
  );
}
