# Makefile for Remna Monorepo

.PHONY: help install dev-web start-mobile run-android run-ios

help:
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@echo "  install      Install all dependencies for the monorepo"
	@echo "  dev-web      Start the web development server"
	@echo "  start-mobile Start the React Native Metro bundler"
	@echo "  run-android  Run the mobile app on Android"
	@echo "  run-ios      Run the mobile app on iOS"

install:
	@echo "Installing dependencies..."
	@npm install

dev-web:
	@echo "Starting web development server..."
	@npm run dev --workspace=packages/web

start-mobile:
	@echo "Starting React Native Metro bundler..."
	@npm run start --workspace=packages/mobile

run-android:
	@echo "Starting mobile app on Android..."
	@npm run android --workspace=packages/mobile

run-ios:
	@echo "Starting mobile app on iOS..."
	@npm run ios --workspace=packages/mobile
