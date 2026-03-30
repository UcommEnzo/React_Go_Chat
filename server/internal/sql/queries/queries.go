package queries

import (
	"chat/internal/dto"
	"context"
	"fmt"

	"github.com/jackc/pgx/v5"
)

func CreateUser(conn *pgx.Conn, ctx context.Context, name string, password string) (dto.UserDTO, error) {

	var user dto.UserDTO

	sqlQuery := `INSERT INTO users (name, password) VALUES ($1, $2) RETURNING id, name;`

	err := conn.QueryRow(ctx, sqlQuery, name, password).Scan(&user.Id, &user.Name)
	if err != nil {
		fmt.Println("Unable to insert to database:", err)
		return user, err
	}
	fmt.Println("created user", user.Id, user.Name)
	return user, nil
}

func GetHashedUserPswrd(conn *pgx.Conn, ctx context.Context, name string) (string, error) {

	var password string

	sqlQuery := `SELECT password FROM users
		WHERE name = $1;`

	err := conn.QueryRow(ctx, sqlQuery, name).Scan(&password)
	if err != nil {
		fmt.Println("Unable to get user:", err)
		return "", err
	}
	fmt.Println("qwe", password)

	return password, nil
}

func GetUserByName(conn *pgx.Conn, ctx context.Context, name string) (dto.UserDTO, error) {

	var user dto.UserDTO

	sqlQuery := `SELECT id, name, password FROM users
		WHERE name = $1;`

	err := conn.QueryRow(ctx, sqlQuery, name).Scan(&user.Id, &user.Name, &user.Password)
	if err != nil {
		fmt.Println("Unable to get user:", err)
		return user, err
	}
	fmt.Println("qwe", user)

	return user, nil
}

func InsertUserMsg(conn *pgx.Conn, ctx context.Context, msg dto.MessageDTO) error {

	sqlQuery := `INSERT INTO messages (fromuid, fromuname, messagetext, send_at ) VALUES ($1, $2, $3, $4)`

	_, err := conn.Exec(ctx, sqlQuery, msg.UserId, msg.UserName, msg.Msg, msg.Send_at)
	if err != nil {
		return err
	}
	return nil
}

func GetMessagesList(conn *pgx.Conn, ctx context.Context, limit int, offset int) ([]dto.MessagesListDTO, error) {

	var messagesList []dto.MessagesListDTO

	sqlQuery := `SELECT id, fromuid, fromuname, messagetext, send_at FROM public.messages
		ORDER BY send_at DESC LIMIT $1 OFFSET $2;`

	rows, err := conn.Query(ctx, sqlQuery, limit, offset)
	if err != nil {
		return nil, err
	}

	for rows.Next() {

		var message dto.MessagesListDTO
		err := rows.Scan(&message.Id, &message.Fromuid, &message.Fromuname, &message.Messagetext, &message.Send_at)
		if err != nil {
			return nil, fmt.Errorf("unable to scan row: %w", err)
		}
		messagesList = append(messagesList, message)
	}

	fmt.Println("messages rows", len(messagesList))
	return messagesList, nil
}
