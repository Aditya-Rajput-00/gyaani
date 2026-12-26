from dataclasses import dataclass
import os


def _parse_origins(raw: str) -> tuple[str, ...]:
    origins = tuple(item.strip() for item in raw.split(",") if item.strip())
    return origins or ("http://localhost:5173",)


@dataclass(frozen=True)
class Settings:
    app_name: str = "Gyaani API"
    app_version: str = "0.1.0"
    environment: str = "development"
    api_prefix: str = "/api/v1"
    cors_origins: tuple[str, ...] = ("http://localhost:5173",)
    database_url: str | None = None


def get_settings() -> Settings:
    return Settings(
        app_name=os.getenv("APP_NAME", "Gyaani API"),
        app_version=os.getenv("APP_VERSION", "0.1.0"),
        environment=os.getenv("ENVIRONMENT", "development"),
        api_prefix=os.getenv("API_PREFIX", "/api/v1"),
        cors_origins=_parse_origins(os.getenv("CORS_ORIGINS", "http://localhost:5173")),
        database_url=os.getenv("DATABASE_URL") or None,
    )
