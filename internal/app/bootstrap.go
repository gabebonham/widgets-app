package app

import (
    "widgets-app/internal/modules/greet/presentation"

    "github.com/wailsapp/wails/v3/pkg/application"
)

func registerServices() []application.Service {
    return []application.Service{
        application.NewService(&presentation.GreetService{}),
    }
}