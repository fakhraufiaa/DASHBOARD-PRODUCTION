import { LinesWiring } from "@/components/lines-wiring";
import { ButtonLines } from "@/components/button-lines";

export default function ProductionWiringLines() { 
    return (
        // <div className="grid grid-cols-1 md:grid-cols-1">
        //     <LinesWiring />
        // </div>
        <div className="grid place-items-center px-4">
            <div className="w-full max-w-2xl">
                <LinesWiring />
            </div>
            <ButtonLines />
        </div>
       

    )
}
