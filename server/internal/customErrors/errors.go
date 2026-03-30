package customErrors

import (
	"chat/internal/dto"
	"encoding/json"
	"fmt"
	"net/http"
)

func ErrorResponse(w http.ResponseWriter, message string, code int) {

	fmt.Println("ErrorResponse")
	response := dto.ResponseErrorDTO{
		Message: message,
		Code:    code,
	}
	w.WriteHeader(http.StatusUnauthorized)

	if errResp := json.NewEncoder(w).Encode(response); errResp != nil {
		fmt.Println("Error encoding response", errResp)
	}
}
