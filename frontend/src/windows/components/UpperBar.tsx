import { X } from "lucide-react";
import { LucideIcon } from "lucide-react/types";

interface Props {
    Icon: LucideIcon
    title: string
}

export default function UpperBar({ Icon, title }: Props) {
    return <div className=" p-3 border-b-1 border-dashed border-teal flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Icon />
            <h2 className="font-extrabold">{title}</h2>
        </div>
        <div>
            <X />
        </div>
    </div>
}