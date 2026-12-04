import { ReactNode } from "react";
import NavBar from "../Components/NavBar";

export default function LayoutGeneral({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <NavBar />
            {children}
        </div>
    );
}
