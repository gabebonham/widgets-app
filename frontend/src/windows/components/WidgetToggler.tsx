import { Switch } from "@heroui/react"
import { LucideIcon } from "lucide-react/types"
import { useState } from "react"

interface Props {
    Icon: LucideIcon
    title: string
    description: string
}
export default function WidgetToggler({ Icon, title, description }: Props) {
    const [toggleOn, toggle] = useState(false)
    return <div className="border-2 border-graphite/50 rounded-md py-2 px-3 flex items-start justify-between">
        <div className="flex items-center gap-2">
            <div className="size-10 shrink-0 bg-teal text-silver rounded-sm flex items-center justify-center">
                <Icon className="size-5" />
            </div>
            <div>
                <h2 className="font-bold">{title}</h2>
                <p className="text-xs">{description}</p>
            </div>
        </div>
        <div>
            <Switch onChange={toggle}>
                <Switch.Content >
                    <Switch.Control className={toggleOn ? 'bg-teal' : 'bg-silver'}>
                        <Switch.Thumb />
                    </Switch.Control>
                </Switch.Content>
            </Switch>
        </div>
    </div>
}
