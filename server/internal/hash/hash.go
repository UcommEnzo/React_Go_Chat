package hash

import (
	"fmt"

	"golang.org/x/crypto/bcrypt"
)

func hashPassword(password string) (string, error) {

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.MinCost)
	if err != nil {
		return "", fmt.Errorf("failed to hash password: %w", err)
	}
	return string(hashedPassword), nil
}

func HashPassword(password string) (string, error) {
	hash, err := hashPassword(password)
	if err != nil {
		fmt.Println("Hash error:", err)
		return "", err
	}
	fmt.Println("Stored Hash:", hash)

	return hash, nil
}

func ComparePassword(dbHashedPassword []byte, receivedPassword []byte) error {
	if err := bcrypt.CompareHashAndPassword(dbHashedPassword, receivedPassword); err != nil {
		return err
	}

	return nil
}
