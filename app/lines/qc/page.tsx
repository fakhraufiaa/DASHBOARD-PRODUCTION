import { LinesQc } from "@/components/lines-qc";
import { ButtonLines } from "@/components/button-lines";

export default function ProductionQcLines() { 
    return (
        <div className="grid place-items-center px-4">
            <div className="w-full max-w-2xl">
                <LinesQc />
            </div>
            <ButtonLines />
        </div>

    )
}
