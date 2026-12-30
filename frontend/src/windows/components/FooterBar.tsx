import { Separator } from "@heroui/react";
import { Info, Settings } from "lucide-react";


export default function FooterBar() {
    return <div className="text-xs flex items-center justify-around pr-2">
        <div className="flex items-center justify-center">
            <div className="flex items-center gap-4">
                <Settings className="size-4"/>
                <h4>Configurações</h4>
            </div>
        </div>
        <Separator orientation="vertical" className=" bg-graphite/50"/>
        <div className="flex items-center justify-center">
            <div className="flex items-center gap-4">
                <Info className="size-4"/>
                <h4>Sobre</h4>
            </div>
        </div>
    </div>
}
