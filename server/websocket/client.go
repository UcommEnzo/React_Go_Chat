package websocket

import (
	"chat/internal/dto"
	"chat/internal/sql/queries"
	"context"
	"encoding/json"
	"fmt"
	"log"
	"time"

	"github.com/gorilla/websocket"
	"github.com/jackc/pgx/v5"
)

type Client struct {
	Name    string
	Conn    *websocket.Conn
	Connect *pgx.Conn
	Pool    *Pool
	Ctx     context.Context
}

type Message struct {
	UserId   int       `json:"id"`
	UserName string    `json:"name"`
	Body     string    `json:"msgBody"`
	Send_at  time.Time `json:"send_at"`
}

func (c *Client) Read() {
	defer func() {
		c.Pool.Unregister <- c
		c.Conn.Close()
	}()

	for {
		_, p, err := c.Conn.ReadMessage()
		if err != nil {
			log.Println(err)
			return
		}

		var messageData Message

		errMsg := json.Unmarshal([]byte(p), &messageData)
		if errMsg != nil {
			fmt.Println("Failed to unmarshal json msgdata")
		}

		if messageData.Body != "" {
			msgQueryArgs := dto.MessageDTO{UserId: messageData.UserId, UserName: messageData.UserName, Msg: messageData.Body, Send_at: messageData.Send_at}
			sendMsgErr := queries.InsertUserMsg(c.Connect, c.Ctx, msgQueryArgs)
			if sendMsgErr != nil {
				fmt.Print("Failed to insert user message: ", sendMsgErr)
			}
		} else {
			fmt.Println("Body is empty")
		}

		c.Pool.Broadcast <- messageData
	}
}
