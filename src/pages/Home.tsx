export default function Home() {
  return (
    <div>
      <div className="flex justify-between items-center mt-[200px] max-md:flex-col">
        <div className="w-[50%] flex flex-col gap-[40px]  max-md:w-full">
          <div className="flex flex-col gap-[24px]">
            <p className="font-[700] text-[48px] text-[#D2D2D2]">
              Mutual Investment
            </p>
            <p className="font-[400] text-[24px] text-[#A9A9A9]">
              At Finance we care about your future. We help you invest the way
              you want. So you can relax, have fun and let your fund grow.
            </p>
          </div>
          <div className="w-[241px] max-md:w-full">
            <button className="w-[241px] max-md:w-full h-[58px] rounded-full bg-[#27AE60] font-[600] text-[24px] text-white">
              Learn more
            </button>
            <div className="bg-[#27AE60] w-[69.5px] mt-[10px] h-[2px] mx-auto"></div>
          </div>
        </div>
        <div className="w-[50%] max-md:w-full flex justify-start items-start bg-[`url('/images/mango.png')`]">
          <img src="/icons/Revenue-bro 1.svg" alt="" />
        </div>
      </div>
    </div>
  );
}
