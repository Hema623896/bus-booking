// import Container from "./Container";

// export default function Navbar() {
//   return (
//     <header className="bg-white shadow-sm border-b">
//       <Container className="flex justify-between items-center py-4">
//         <h1 className="text-xl font-bold text-slate-900">BusBooking 🚍</h1>
//         <div className="space-x-4">
//           <button className="px-4 py-2 border rounded-lg">Login</button>
//           <button className="px-4 py-2 bg-slate-900 text-white rounded-lg">
//             Signup
//           </button>
//         </div>
//       </Container>
//     </header>
//   );
// }
import Container from "./Container";
import { FaBus } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="bg-[#0F172A] text-white shadow-lg">
      <Container className="flex items-center justify-between py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-red-500 p-2 rounded-lg">
            <FaBus className="text-white text-lg" />
          </div>
          <h1 className="text-xl font-bold">BusBooking</h1>
        </div>

        {/* Right buttons */}
        <div className="space-x-4">
          <button className="px-4 py-2 border border-white/40 rounded-lg hover:bg-white/10">
            Login
          </button>

          <button className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 font-semibold">
            Signup
          </button>
        </div>

      </Container>
    </header>
  );
}