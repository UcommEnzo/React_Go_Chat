package main

import (
	"chat/handlers"
	"chat/internal/sql/connect"
	"context"
	"fmt"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	fmt.Println("Chat server started")
	ctx := context.Background()
	conn, err := connect.CreateConnection(ctx)
	if err != nil {
		fmt.Println(err)
	}
	defer conn.Close(ctx)

	router := mux.NewRouter()
	router.Path("/ws").HandlerFunc(handlers.ChatWSHandle(ctx, conn))
	router.Path("/signin").Methods("POST").HandlerFunc(handlers.HandleSignIn(ctx, conn))
	router.Path("/signup").Methods("POST").HandlerFunc(handlers.HandleSignUp(ctx, conn))
	router.Path("/messages").Methods("POST").HandlerFunc(handlers.HandleGetMessages(ctx, conn))

	c := cors.New(cors.Options{
		AllowedOrigins:   []string{os.Getenv("DOMAIN")},
		AllowCredentials: true,
	})

	http.ListenAndServe(":8080", c.Handler(router))
}
