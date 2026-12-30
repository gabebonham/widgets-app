package main

import (
	"log"

	"widgets-app/internal/app"
)

func main() {
	application, err := app.NewApp(assets)
	if err != nil {
		log.Fatal(err)
	}

	if err := application.Run(); err != nil {
		log.Fatal(err)
	}
}
