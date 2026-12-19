export class ConversationNotFoundError extends Error {
    constructor() {
        super("Conversation with this id does not exist");
        this.name = "ConversationNotFoundError";
    }
}