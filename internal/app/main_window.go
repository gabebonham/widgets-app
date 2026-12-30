package app

import (
	"github.com/wailsapp/wails/v3/pkg/application"
)

func registerWindows(app *application.App) {
	app.Window.NewWithOptions(
		application.WebviewWindowOptions{
			Title:          "Widgets App",
			Width:          300,
			Height:         500,
			Frameless:      true,
			BackgroundType: application.BackgroundTypeTransparent,

			BackgroundColour: application.NewRGBA(0, 0, 0, 0),

			Windows: application.WindowsWindow{
				NonClientRegionSupport:            true,
				DisableFramelessWindowDecorations: true,
			},

			URL: "/windows/orchestrator",
		},
	)
}
