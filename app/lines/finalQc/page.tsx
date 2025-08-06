import { LinesFinalQc } from "@/components/lines-final-qc";
import { ButtonLines } from "@/components/button-lines";

export default function ProductionFinalLines() { 
    return (
        <div className="grid place-items-center px-4">
            <div className="w-full max-w-2xl">
                <LinesFinalQc />
            </div>
            <ButtonLines />
        </div>

    )
}
