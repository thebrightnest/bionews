.PHONY: install dev build test lint format type-check security-audit smoke validate hooks lock

install:
	npm ci

dev:
	npm run dev

build:
	npm run build

test:
	npm test

lint:
	npm run lint

format:
	npm run format

type-check:
	npm run type-check

security-audit:
	npm run security-audit
	@! grep -rnE "(AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{36}|-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----)" src/ tests/

smoke:
	bash .agents/smoke/checks.sh

validate: lint type-check test

hooks:
	git config core.hooksPath .githooks
	chmod +x .githooks/pre-commit .agents/smoke/checks.sh

lock:
	npm install --package-lock-only
