package handlers

import (
	"chat/internal/customErrors"
	"chat/internal/dto"
	"chat/internal/hash"
	"chat/internal/sql/queries"
	"chat/websocket"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5"
)

func ChatWSHandle(ctx context.Context, connect *pgx.Conn) http.HandlerFunc {
	fmt.Println("WS endpoint")
	pool := websocket.NewPool()
	go pool.Start()

	var msg websocket.Message

	return func(w http.ResponseWriter, r *http.Request) {

		conn, err := websocket.Upgrade(w, r)
		if err != nil {
			fmt.Fprintf(w, "%+V\n", err)
		}

		_, p, err := conn.ReadMessage()
		errMsg := json.Unmarshal([]byte(p), &msg)
		if errMsg != nil {
			fmt.Println("Failed to unmarshal json msgdata")
		}
		fmt.Println("---===---", msg.UserName)

		client := &websocket.Client{
			Name:    msg.UserName,
			Conn:    conn,
			Pool:    pool,
			Ctx:     ctx,
			Connect: connect,
		}

		pool.Register <- client
		client.Read()
	}

}

func HandleSignIn(ctx context.Context, conn *pgx.Conn) http.HandlerFunc {
	fmt.Println("HandleSignIn endpoint")

	type responseUser struct {
		Id   int
		Name string
	}

	return func(w http.ResponseWriter, r *http.Request) {

		var user dto.UserDTO

		if err := json.NewDecoder(r.Body).Decode(&user); err != nil {
			fmt.Println(err)
			return
		}

		dbUser, err := queries.GetUserByName(conn, ctx, user.Name)
		if err != nil {
			fmt.Println(err)
		}
		fmt.Println("dbUser.Password", dbUser.Password)
		compareErr := hash.ComparePassword([]byte(dbUser.Password), []byte(user.Password))
		if compareErr != nil {
			fmt.Println("compareErr", compareErr)

			customErrors.ErrorResponse(w, "Неверное имя или пароль", http.StatusUnauthorized)
			return
		}

		response := responseUser{
			Id:   dbUser.Id,
			Name: dbUser.Name,
		}

		//w.WriteHeader(http.StatusOK)
		errwrite := json.NewEncoder(w).Encode(response)
		if errwrite != nil {
			http.Error(w, errwrite.Error(), http.StatusInternalServerError)
			return
		}

		fmt.Println("user signin")
	}

}

func HandleSignUp(ctx context.Context, conn *pgx.Conn) http.HandlerFunc {
	fmt.Println("HandleSignUp endpoint")

	return func(w http.ResponseWriter, r *http.Request) {

		var user dto.UserDTO

		if err := json.NewDecoder(r.Body).Decode(&user); err != nil {
			fmt.Println(err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}

		fmt.Println("user", user.Name, user.Password)

		hashedPassword, hashErr := hash.HashPassword(user.Password)
		if hashErr != nil {
			fmt.Println(hashErr)
			customErrors.ErrorResponse(w, hashErr.Error(), http.StatusInternalServerError)
			return
		}

		user, createErr := queries.CreateUser(conn, ctx, user.Name, hashedPassword)
		if createErr != nil {
			if strings.Contains(createErr.Error(), "SQLSTATE 23505") {
				customErrors.ErrorResponse(w, "Пользователь с таким именем уже существует", http.StatusInternalServerError)
				return
			}
			fmt.Println("Failed to create new user", createErr)
			customErrors.ErrorResponse(w, "Не удалось создать пользователя", http.StatusInternalServerError)
			//http.Error(w, createErr.Error(), http.StatusInternalServerError)
			return
		}

		user.Token = &hashedPassword
		errwrite := json.NewEncoder(w).Encode(user)
		if errwrite != nil {
			customErrors.ErrorResponse(w, errwrite.Error(), http.StatusInternalServerError)
			return
		}
		//w.WriteHeader(http.StatusOK)

		fmt.Println("user created")
	}
}

func HandleGetMessages(ctx context.Context, conn *pgx.Conn) http.HandlerFunc {
	fmt.Println("HandleGetMessages endpoint")

	return func(w http.ResponseWriter, r *http.Request) {

		var pagination dto.PaginationDTO

		if err := json.NewDecoder(r.Body).Decode(&pagination); err != nil {
			fmt.Println(err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}

		fmt.Println("pagination", pagination.Limit, pagination.Offset)

		messages, msgErr := queries.GetMessagesList(conn, ctx, pagination.Limit, pagination.Offset)
		if msgErr != nil {
			fmt.Println("Failed to get messages", msgErr)
			http.Error(w, msgErr.Error(), http.StatusInternalServerError)
			return
		}

		errwrite := json.NewEncoder(w).Encode(messages)
		if errwrite != nil {
			http.Error(w, errwrite.Error(), http.StatusInternalServerError)
			return
		}

		w.WriteHeader(http.StatusOK)
		fmt.Println("messages received")
	}
}
