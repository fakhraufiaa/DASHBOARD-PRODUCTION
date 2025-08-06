import { LinesLabelling } from "@/components/lines-labelling";
import { ButtonLines } from "@/components/button-lines";

export default function ProductionLabelLines() { 
    return (
        <div className="grid place-items-center px-4">
            <div className="w-full max-w-2xl">
                <LinesLabelling />
            </div>
            <ButtonLines />
        </div>

    )
}
