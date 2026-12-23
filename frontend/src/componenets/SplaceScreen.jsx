import { FiFileText } from "react-icons/fi";

export default function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-white">
      <div className="animate-fade flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
          <FiFileText size={30} />
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
          Zyntra
        </h1>
        <p className="mt-1 text-sm text-slate-500">Credit & Debit Notes</p>
      </div>
    </div>
  );
}