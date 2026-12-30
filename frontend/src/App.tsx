import OrchestratorWindow from "./windows/orchestrator/OrchestratorWindow"
import "../public/style.css"

function App() {
    const path = window.location.pathname

    switch (path) {
        case "/windows/orchestrator":
            return <div className="titlebar app-shell ">
                <div className="app-content blueprint-bg">
                    <OrchestratorWindow />
                </div>
            </div>
        default:
            return <div>Window not found</div>
    }
}

export default App