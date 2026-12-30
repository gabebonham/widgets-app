
import UpperBar from "../components/UpperBar";
import { Music, Notebook, PanelsTopLeft } from "lucide-react";
import WidgetToggler from "../components/WidgetToggler";
import FooterBar from "../components/FooterBar";

export default function OrchestratorWindow() {
  const descriptionMusic = 'Controle sua música com facilidade.'
  const descriptionNotes = 'Anote ideias e organize suas tarefas.'
  return (
    <div className=" text-sm flex flex-col justify-between h-full pb-4">
      <div>
        <UpperBar Icon={PanelsTopLeft} title="Widget App" />
        <div className="p-4 space-y-3">
          <h4 className="text-graphit">Escolha quais widgets aparecerão na tela.</h4>
          <div className="space-y-4">
            <div>
              <WidgetToggler Icon={Music} description={descriptionMusic} title="Music Player" />
            </div>
            <div>
              <WidgetToggler Icon={Notebook} description={descriptionNotes} title="Notas e Tarefas" />
            </div>
          </div>
        </div>
      </div>
      <FooterBar />
    </div>
  )
}
