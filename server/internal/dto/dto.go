package dto

import (
	"time"
)

type UserDTO struct {
	Id       int
	Name     string
	Password string
	Token    *string //hashed password
}

type MessageDTO struct {
	UserId   int
	UserName string
	Msg      string
	Send_at  time.Time
}

type MessagesListDTO struct {
	Id          int       `db:id`
	Fromuid     int       `db:fromuid`
	Fromuname   string    `db:fromuname`
	Messagetext string    `db:messagetext`
	Send_at     time.Time `db: send_at`
}

type PaginationDTO struct {
	Limit  int
	Offset int
}

type ResponseErrorDTO struct {
	Message string `json:"message"`
	Code    int    `json:"code"`
}
