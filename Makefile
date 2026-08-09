.PHONY: dev api frontend install

dev:
	@echo "Starting Document Processor..."
	@make -j2 api frontend

api:
	@echo "Starting FastAPI..."
	cd /Users/abhinavsreenivas/Desktop/projects/document-processor && source venv/bin/activate && uvicorn services.api.main:app --reload

frontend:
	@echo "Starting React..."
	cd /Users/abhinavsreenivas/Desktop/projects/document-processor/frontend && npm start

install:
	@echo "Installing Python dependencies..."
	pip install -r requirements.txt
	@echo "Installing Node dependencies..."
	cd frontend && npm install