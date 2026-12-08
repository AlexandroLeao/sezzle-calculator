// Package httpapi maps the calculator contract to HTTP.
package httpapi

import (
	"encoding/json"
	"io"
	"mime"
	"net/http"

	"github.com/AlexandroLeao/sezzle-calculator/backend/internal/calculator"
)

const maxBodyBytes = 4096

type calculateRequest struct {
	Operation string   `json:"operation"`
	A         *float64 `json:"a"`
	B         *float64 `json:"b,omitempty"`
}

type calculateResponse struct {
	Result float64 `json:"result"`
}
type errorResponse struct {
	Error *calculator.Error `json:"error"`
}

func New() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		switch r.URL.Path {
		case "/healthz":
			if !allow(w, r, http.MethodGet) {
				return
			}
			writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
		case "/api/v1/calculate":
			if !allow(w, r, http.MethodPost) {
				return
			}
			calculate(w, r)
		default:
			fail(w, http.StatusNotFound, "NOT_FOUND", "Route not found.")
		}
	})
}

func calculate(w http.ResponseWriter, r *http.Request) {
	mediaType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil || mediaType != "application/json" {
		fail(w, http.StatusUnsupportedMediaType, "UNSUPPORTED_MEDIA_TYPE", "Use application/json.")
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, maxBodyBytes)
	defer r.Body.Close()
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()
	var req *calculateRequest
	if err := decoder.Decode(&req); err != nil || req == nil {
		fail(w, http.StatusBadRequest, "INVALID_JSON", "Provide a valid JSON object.")
		return
	}
	if err := decoder.Decode(new(any)); err != io.EOF {
		fail(w, http.StatusBadRequest, "INVALID_JSON", "Provide exactly one JSON object.")
		return
	}
	result, calcErr := calculator.Calculate(req.Operation, req.A, req.B)
	if calcErr != nil {
		writeJSON(w, http.StatusBadRequest, errorResponse{Error: calcErr})
		return
	}
	writeJSON(w, http.StatusOK, calculateResponse{Result: result})
}

func allow(w http.ResponseWriter, r *http.Request, method string) bool {
	if r.Method == method {
		return true
	}
	w.Header().Set("Allow", method)
	fail(w, http.StatusMethodNotAllowed, "METHOD_NOT_ALLOWED", "Method not allowed.")
	return false
}

func fail(w http.ResponseWriter, status int, code, message string) {
	writeJSON(w, status, errorResponse{Error: &calculator.Error{Code: code, Message: message}})
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}
