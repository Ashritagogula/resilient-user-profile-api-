const UserRepository = require("../repositories/impl/UserRepository");

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(data) {
    const existingUser = await this.userRepository.findByEmail(
      data.email
    );

    if (existingUser) {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }

    return await this.userRepository.create(data);
  }

  async getUserById(id) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    return user;
  }

  async updateUser(id, data) {
    const user = await this.userRepository.update(id, data);

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    return user;
  }

  async deleteUser(id) {
    const user = await this.userRepository.delete(id);

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    return true;
  }

  async getAllUsers() {
    return await this.userRepository.findAll();
  }
}

module.exports = UserService;