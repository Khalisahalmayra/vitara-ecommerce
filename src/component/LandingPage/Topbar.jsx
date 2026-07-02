 import { useNavigate } from "react-router-dom"

export default function Topbar () {
  const navigate = useNavigate()
    return (
        <>
        <div className="w-full bg-gray-300 text-sm py-2 px-4 font-medium text-black-700">
    <div class="max-w-screen-xl mx-auto flex justify-between items-center relative">

    {/* <!-- Tombol kiri (bisa kosong atau pakai div kosong buat balance) --> */}
    <div className="w-1/3 flex justify-start"></div>

    {/* <!-- teks atas --> */}
    <div class="w-1/3 flex justify-center text-center">
        Free Standard Delivery & 7 Day Free Returns
    </div>

    {/* <!-- login/register --> */}
    <div className="w-1/3 flex justify-end space-x-2">
        <button 
         onClick={()=> navigate("/log")}
        className="px-4 py-1.5 text-sm font-medium bg-white border border-black hover:bg-gray-200 transition">
        Login
        </button>
        <button 
        onClick={()=> navigate("/reg")}
        className="px-4 py-1.5 text-sm font-medium border bg-white border-black hover:bg-gray-200 transition">
        Register
        </button>
    </div>
    </div>
</div>
        </>
    )
}