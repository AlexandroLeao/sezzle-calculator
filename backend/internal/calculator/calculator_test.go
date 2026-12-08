package calculator

import (
	"math"
	"testing"
)

func ptr(n float64) *float64 { return &n }

func TestCalculate(t *testing.T) {
	cases := []struct {
		name, op string
		a, b     *float64
		want     float64
		code     string
	}{
		{"addition", "add", ptr(10), ptr(5), 15, ""},
		{"subtraction", "subtract", ptr(3), ptr(5), -2, ""},
		{"multiplication", "multiply", ptr(-2), ptr(4), -8, ""},
		{"division", "divide", ptr(5), ptr(2), 2.5, ""},
		{"power", "power", ptr(2), ptr(3), 8, ""},
		{"zero power zero", "power", ptr(0), ptr(0), 1, ""},
		{"root", "sqrt", ptr(9), nil, 3, ""},
		{"percentage", "percentage", ptr(25), nil, .25, ""},
		{"decimal", "add", ptr(.1), ptr(.2), .3, ""},
		{"normalize zero", "multiply", ptr(-1), ptr(0), 0, ""},
		{"unknown", "mod", ptr(4), ptr(2), 0, "UNKNOWN_OPERATION"},
		{"missing a", "add", nil, ptr(1), 0, "INVALID_OPERANDS"},
		{"missing b", "add", ptr(1), nil, 0, "INVALID_OPERANDS"},
		{"extra b", "sqrt", ptr(4), ptr(1), 0, "INVALID_OPERANDS"},
		{"infinite input", "add", ptr(math.Inf(1)), ptr(1), 0, "INVALID_OPERANDS"},
		{"nan input", "add", ptr(1), ptr(math.NaN()), 0, "INVALID_OPERANDS"},
		{"divide zero", "divide", ptr(1), ptr(0), 0, "DIVISION_BY_ZERO"},
		{"negative zero divisor", "divide", ptr(1), ptr(math.Copysign(0, -1)), 0, "DIVISION_BY_ZERO"},
		{"negative root", "sqrt", ptr(-1), nil, 0, "DOMAIN_ERROR"},
		{"overflow", "multiply", ptr(math.MaxFloat64), ptr(2), 0, "DOMAIN_ERROR"},
		{"nonreal power", "power", ptr(-2), ptr(.5), 0, "DOMAIN_ERROR"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got, err := Calculate(tc.op, tc.a, tc.b)
			if tc.code != "" {
				if err == nil || err.Code != tc.code {
					t.Fatalf("expected %s, got %v", tc.code, err)
				}
				return
			}
			if err != nil || math.Abs(got-tc.want) > 1e-12 || (got == 0 && math.Signbit(got)) {
				t.Fatalf("got %v, %v; expected %v", got, err, tc.want)
			}
		})
	}
}
