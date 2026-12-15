export class UserAlreadyExistsError extends Error {
  constructor() {
    super("User with this email already exists");
    this.name = "UserAlreadyExistsError";
  }
}

export class UserNotFoundById extends Error {
  constructor() {
    super("User with this id does not exist");
    this.name = "UserNotFoundById";
  }
}
