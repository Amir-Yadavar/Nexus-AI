export class AIServiceError extends Error {
  constructor(message = "AI service is unavailable") {
    super(message);
    this.name = "AIServiceError";
  }
}