from fastapi import FastAPI
from src.config.database import Base, engine
from src.config.cors import setup_cors
from src.Authentication.routes.route import router as user_routes

Base.metadata.create_all(engine)

app = FastAPI()
app.include_router(user_routes)
setup_cors(app)

@app.get("/db-connection")
def home():
    return {
        "message": "FastAPI is running successfully"
    }