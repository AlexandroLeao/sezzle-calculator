package webui

import (
	"net/http/httptest"
	"strings"
	"testing"
	"testing/fstest"

	"github.com/AlexandroLeao/sezzle-calculator/backend/internal/httpapi"
)

func TestHostedRoutes(t *testing.T) {
	h := New(httpapi.New(), fstest.MapFS{
		"index.html":    {Data: []byte("<!doctype html><title>Calculator</title>")},
		"assets/app.js": {Data: []byte("console.log('calculator')")},
		"private.txt":   {Data: []byte("not public")},
	})
	cases := []struct {
		name, method, path, body, want string
		status                         int
	}{
		{"index", "GET", "/", "", "<title>Calculator</title>", 200},
		{"head", "HEAD", "/", "", "", 200},
		{"asset", "GET", "/assets/app.js", "", "calculator", 200},
		{"missing asset", "GET", "/assets/missing.js", "", "", 404},
		{"no listing", "GET", "/assets/", "", "", 404},
		{"no private file", "GET", "/private.txt", "", "NOT_FOUND", 404},
		{"no traversal", "GET", "/assets/../private.txt", "", "", 404},
		{"method", "POST", "/", "", "Method not allowed", 405},
		{"health", "GET", "/healthz", "", `"status":"ok"`, 200},
		{"calculation", "POST", "/api/v1/calculate", `{"operation":"add","a":2,"b":3}`, `"result":5`, 200},
		{"api error", "POST", "/api/v1/calculate", `{"operation":"divide","a":8,"b":0}`, "DIVISION_BY_ZERO", 400},
		{"unknown API", "GET", "/api/v1/unknown", "", "NOT_FOUND", 404},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			r := httptest.NewRequest(tc.method, tc.path, strings.NewReader(tc.body))
			r.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()
			h.ServeHTTP(w, r)
			if w.Code != tc.status || !strings.Contains(w.Body.String(), tc.want) {
				t.Fatalf("got %d %q; want %d containing %q", w.Code, w.Body.String(), tc.status, tc.want)
			}
			if strings.Contains(w.Body.String(), "not public") {
				t.Fatal("private file exposed")
			}
			if tc.name == "head" && w.Body.Len() != 0 {
				t.Fatal("HEAD returned a body")
			}
			if tc.name == "index" && (!strings.HasPrefix(w.Header().Get("Content-Type"), "text/html") || w.Header().Get("Content-Security-Policy") == "") {
				t.Fatal("missing HTML content type or CSP")
			}
		})
	}
}
