package main

import (
	"context"
	"errors"
	"io/fs"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/AlexandroLeao/sezzle-calculator/backend/internal/httpapi"
	"github.com/AlexandroLeao/sezzle-calculator/backend/internal/webui"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	handler := httpapi.New()
	if dir := os.Getenv("STATIC_DIR"); dir != "" {
		assets := os.DirFS(dir)
		if info, err := fs.Stat(assets, "index.html"); err != nil || !info.Mode().IsRegular() {
			log.Fatal("STATIC_DIR must contain a built index.html")
		}
		handler = webui.New(handler, assets)
	}
	server := &http.Server{
		Addr: ":" + port, Handler: handler,
		ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second,
		WriteTimeout: 10 * time.Second, IdleTimeout: 60 * time.Second,
	}
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	go func() {
		log.Printf("calculator API listening on port %s", port)
		if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatal(err)
		}
	}()
	<-ctx.Done()
	shutdown, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := server.Shutdown(shutdown); err != nil {
		log.Printf("shutdown: %v", err)
	}
}
