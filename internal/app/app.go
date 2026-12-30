package app

import (
	"io/fs"

	"github.com/wailsapp/wails/v3/pkg/application"
)

type App struct {
	wails *application.App
}

func NewApp(assets fs.FS) (*App, error) {
	wails := application.New(application.Options{
		Name:        "widgets-app",
		Description: "Desktop Widgets Application",

		Services: registerServices(),

		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
	})

	registerWindows(wails)

	return &App{
		wails: wails,
	}, nil
}

func (a *App) Run() error {
	return a.wails.Run()
}
