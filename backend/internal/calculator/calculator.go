// Package calculator contains the arithmetic rules, independent of HTTP.
package calculator

import "math"

type Error struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *Error) Error() string { return e.Message }

func Calculate(operation string, a, b *float64) (float64, *Error) {
	binary := false
	switch operation {
	case "add", "subtract", "multiply", "divide", "power":
		binary = true
	case "sqrt", "percentage":
	default:
		return 0, &Error{"UNKNOWN_OPERATION", "Unsupported operation."}
	}
	if a == nil || !finite(*a) || (binary && (b == nil || !finite(*b))) || (!binary && b != nil) {
		return 0, &Error{"INVALID_OPERANDS", "Provide valid finite operands for this operation."}
	}
	var result float64
	switch operation {
	case "add":
		result = *a + *b
	case "subtract":
		result = *a - *b
	case "multiply":
		result = *a * *b
	case "divide":
		if *b == 0 {
			return 0, &Error{"DIVISION_BY_ZERO", "Cannot divide by zero."}
		}
		result = *a / *b
	case "power":
		result = math.Pow(*a, *b)
	case "sqrt":
		if *a < 0 {
			return 0, &Error{"DOMAIN_ERROR", "Cannot take the square root of a negative number."}
		}
		result = math.Sqrt(*a)
	case "percentage":
		result = *a / 100
	}
	if !finite(result) {
		return 0, &Error{"DOMAIN_ERROR", "Result is not a finite real number."}
	}
	if result == 0 {
		result = 0
	} // Normalize negative zero for display.
	return result, nil
}

func finite(n float64) bool { return !math.IsNaN(n) && !math.IsInf(n, 0) }
