package httpapi

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestContract(t *testing.T) {
	cases := []struct {
		name, method, path, contentType, body string
		status                                int
		code                                  string
		result                                *float64
		allow                                 string
	}{
		{"add", "POST", "/api/v1/calculate", "application/json", `{"operation":"add","a":2,"b":3}`, 200, "", number(5), ""},
		{"unary", "POST", "/api/v1/calculate", "application/json; charset=utf-8", `{"operation":"sqrt","a":16}`, 200, "", number(4), ""},
		{"null b unary", "POST", "/api/v1/calculate", "application/json", `{"operation":"sqrt","a":16,"b":null}`, 200, "", number(4), ""},
		{"divide by zero", "POST", "/api/v1/calculate", "application/json", `{"operation":"divide","a":2,"b":0}`, 400, "DIVISION_BY_ZERO", nil, ""},
		{"missing operand", "POST", "/api/v1/calculate", "application/json", `{"operation":"add","a":2}`, 400, "INVALID_OPERANDS", nil, ""},
		{"unknown operation", "POST", "/api/v1/calculate", "application/json", `{"operation":"mod","a":2,"b":3}`, 400, "UNKNOWN_OPERATION", nil, ""},
		{"negative sqrt", "POST", "/api/v1/calculate", "application/json", `{"operation":"sqrt","a":-1}`, 400, "DOMAIN_ERROR", nil, ""},
		{"malformed", "POST", "/api/v1/calculate", "application/json", `{`, 400, "INVALID_JSON", nil, ""},
		{"unknown field", "POST", "/api/v1/calculate", "application/json", `{"operation":"add","a":2,"b":3,"extra":true}`, 400, "INVALID_JSON", nil, ""},
		{"trailing", "POST", "/api/v1/calculate", "application/json", `{"operation":"add","a":2,"b":3} {}`, 400, "INVALID_JSON", nil, ""},
		{"wrong type", "POST", "/api/v1/calculate", "application/json", `{"operation":"add","a":"2","b":3}`, 400, "INVALID_JSON", nil, ""},
		{"null body", "POST", "/api/v1/calculate", "application/json", `null`, 400, "INVALID_JSON", nil, ""},
		{"array body", "POST", "/api/v1/calculate", "application/json", `[]`, 400, "INVALID_JSON", nil, ""},
		{"oversize", "POST", "/api/v1/calculate", "application/json", strings.Repeat(" ", 4097) + `{}`, 400, "INVALID_JSON", nil, ""},
		{"wrong media", "POST", "/api/v1/calculate", "text/plain", `{}`, 415, "UNSUPPORTED_MEDIA_TYPE", nil, ""},
		{"method", "GET", "/api/v1/calculate", "", "", 405, "METHOD_NOT_ALLOWED", nil, "POST"},
		{"health", "GET", "/healthz", "", "", 200, "", nil, ""},
		{"health method", "POST", "/healthz", "", "", 405, "METHOD_NOT_ALLOWED", nil, "GET"},
		{"unknown route", "GET", "/unknown", "", "", 404, "NOT_FOUND", nil, ""},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			r := httptest.NewRequest(tc.method, tc.path, strings.NewReader(tc.body))
			r.Header.Set("Content-Type", tc.contentType)
			w := httptest.NewRecorder()
			New().ServeHTTP(w, r)
			if w.Code != tc.status || w.Header().Get("Allow") != tc.allow || !strings.HasPrefix(w.Header().Get("Content-Type"), "application/json") {
				t.Fatalf("unexpected response: %d %s", w.Code, w.Body)
			}
			if tc.code != "" {
				var body errorResponse
				if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil || body.Error == nil || body.Error.Code != tc.code || body.Error.Message == "" {
					t.Fatalf("bad error: %s", w.Body)
				}
				return
			}
			if tc.result != nil {
				var body calculateResponse
				if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil || body.Result != *tc.result {
					t.Fatalf("bad result: %s", w.Body)
				}
				return
			}
			var body map[string]string
			if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil || body["status"] != "ok" {
				t.Fatalf("bad health: %s", w.Body)
			}
		})
	}
}
func number(n float64) *float64 { return &n }

var _ http.Handler = New()
