import { Button } from "@/components/ui/button";

export function ButtonLines() {
    return (
        <div className="flex justify-center space-x-4 mt-4">
            <Button variant="outline" className="w-32">
                Batal
            </Button>
            <Button className="w-32 bg-green-600 hover:bg-green-700 text-white">
                Simpan
            </Button>
        </div>
    )
}