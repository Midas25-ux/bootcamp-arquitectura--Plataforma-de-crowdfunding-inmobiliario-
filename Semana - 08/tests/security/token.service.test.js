import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';

process.env.JWT_SECRET  = 'test-secret-de-al-menos-32-caracteres-para-testing';
process.env.APP_NAME    = 'crowdfunding-test';
process.env.JWT_EXPIRES_IN = '15m';
process.env.BCRYPT_ROUNDS  = '10';
process.env.ALLOWED_ORIGINS = 'http://localhost:5173';

const { TokenService } = await import('../../src/infrastructure/security/token.service.js');

describe('TokenService', () => {
  let tokenService;

  before(() => {
    tokenService = new TokenService();
  });

  it('firma y verifica un token válido', () => {
    const payload = { userId: '123', role: 'INVERSOR' };
    const token = tokenService.sign(payload);

    assert.ok(typeof token === 'string', 'El token debe ser un string');
    assert.ok(token.split('.').length === 3, 'El token JWT debe tener 3 segmentos');

    const decoded = tokenService.verify(token);
    assert.strictEqual(decoded.userId, payload.userId);
    assert.strictEqual(decoded.role, payload.role);
  });

  it('lanza error en token manipulado', () => {
    const token = tokenService.sign({ userId: '123', role: 'INVERSOR' });
    const tampered = token.slice(0, -5) + 'xxxxx';

    assert.throws(
      () => tokenService.verify(tampered),
      /invalid signature|jwt malformed/i
    );
  });

  it('incluye el issuer correcto en el payload', () => {
    const token = tokenService.sign({ userId: '456', role: 'ADMIN' });
    const decoded = tokenService.verify(token);
    assert.strictEqual(decoded.iss, 'crowdfunding-test');
  });
});
