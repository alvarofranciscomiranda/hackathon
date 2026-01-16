use actix_cors::Cors;
use actix_web::{web, App, HttpResponse, HttpServer, Responder};
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct Message {
    text: String,
}

#[derive(Serialize, Deserialize)]
struct Response {
    message: String,
    timestamp: String,
}

async fn health_check() -> impl Responder {
    HttpResponse::Ok().json(Response {
        message: "Backend is running!".to_string(),
        timestamp: chrono::Local::now().to_rfc3339(),
    })
}

async fn hello(body: web::Json<Message>) -> impl Responder {
    HttpResponse::Ok().json(Response {
        message: format!("Hello from Rust backend! You said: {}", body.text),
        timestamp: chrono::Local::now().to_rfc3339(),
    })
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    println!("Starting backend server on 0.0.0.0:8000");

    HttpServer::new(|| {
        let cors = Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header();

        App::new()
            .wrap(cors)
            .route("/health", web::get().to(health_check))
            .route("/api/hello", web::post().to(hello))
    })
    .bind("0.0.0.0:8000")?
    .run()
    .await
}
