include .env
export

run:
	@go run main.go

mgr-up:
	migrate -path migrations -database ${DB_CONN}"?sslmode=disable" up

mgr-down:
	migrate -path migrations -database ${DB_CONN}"?sslmode=disable" down