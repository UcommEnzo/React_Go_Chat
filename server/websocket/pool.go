package websocket

import (
	"fmt"
	"time"
)

type Pool struct {
	Register   chan *Client
	Unregister chan *Client
	Clients    map[*Client]bool
	Broadcast  chan Message
}

func NewPool() *Pool {
	return &Pool{
		Register:   make(chan *Client),
		Unregister: make(chan *Client),
		Clients:    make(map[*Client]bool),
		Broadcast:  make(chan Message),
	}
}

func (pool *Pool) Start() {
	for {
		select {
		case client := <-pool.Register:
			pool.Clients[client] = true
			fmt.Println("Size of conn pool: ", len(pool.Clients))
			newClientName := client.Name
			for client, _ := range pool.Clients {
				fmt.Println("case client", client.Name)
				client.Conn.WriteJSON(Message{UserName: newClientName, Body: " joined", Send_at: time.Now().UTC().Add(3 * time.Hour)})
			}
			break
		case client := <-pool.Unregister:
			delete(pool.Clients, client)
			fmt.Println("Size of Connection Pool: ", len(pool.Clients))
			newClientName := client.Name
			for client, _ := range pool.Clients {
				client.Conn.WriteJSON(Message{UserName: newClientName, Body: " disconnected...", Send_at: time.Now().UTC().Add(3 * time.Hour)})
			}
			break

		case message := <-pool.Broadcast:
			fmt.Println("Sending message to all clients in Pool", message)
			for client, _ := range pool.Clients {
				fmt.Println("broadcast:", message)
				if err := client.Conn.WriteJSON(message); err != nil {
					fmt.Println(err)
					return
				}
			}
		}
	}
}
