const ROLES_VALIDOS = ['INVERSOR', 'PROMOTOR', 'ADMIN'];

export class RegisterUserUseCase {
  #userRepository;
  #passwordService;

  constructor({ userRepository, passwordService }) {
    this.#userRepository = userRepository;
    this.#passwordService = passwordService;
  }

  async execute({ email, password, role }) {
    if (!ROLES_VALIDOS.includes(role)) {
      throw Object.assign(new Error(`Rol inválido. Debe ser: ${ROLES_VALIDOS.join(', ')}`), { statusCode: 400 });
    }

    const existing = await this.#userRepository.findByEmail(email);
    if (existing) {
      throw Object.assign(new Error('Email ya registrado'), { statusCode: 409 });
    }

    const passwordHash = await this.#passwordService.hash(password);
    const user = await this.#userRepository.save({ email, passwordHash, role });
    return { id: user.id, email: user.email, role: user.role };
  }
}
