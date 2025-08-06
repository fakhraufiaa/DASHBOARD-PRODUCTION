import { LinesAssy } from "@/components/lines-assy";
import { ButtonLines } from "@/components/button-lines";

export default function ProductionAssyLines() { 
    return (
        <div className="grid place-items-center px-4">
            <div className="w-full max-w-2xl">
                <LinesAssy />
            </div>
            <ButtonLines />
        </div>

    )
}
