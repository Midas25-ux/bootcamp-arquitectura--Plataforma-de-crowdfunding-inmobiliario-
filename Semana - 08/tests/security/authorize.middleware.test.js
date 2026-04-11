import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { authorize } from '../../src/interfaces/http/middlewares/authorize.js';

describe('authorize middleware', () => {
  const makeCtx = (role) => ({
    req: { user: role ? { userId: '1', role } : undefined },
    res: {
      status(s) { this._status = s; return this; },
      json(b)   { this._body = b;   return this; },
    },
  });

  it('permite acceso a rol autorizado', () => {
    const ctx = makeCtx('PROMOTOR');
    let nextCalled = false;
    authorize('INVERSOR', 'PROMOTOR')(ctx.req, ctx.res, () => { nextCalled = true; });
    assert.ok(nextCalled, 'next() debe llamarse para rol autorizado');
  });

  it('retorna 403 para rol no autorizado', () => {
    const ctx = makeCtx('INVERSOR');
    authorize('ADMIN')(ctx.req, ctx.res, () => {});
    assert.strictEqual(ctx.res._status, 403);
  });

  it('retorna 401 sin usuario autenticado', () => {
    const ctx = makeCtx(null);
    authorize('INVERSOR')(ctx.req, ctx.res, () => {});
    assert.strictEqual(ctx.res._status, 401);
  });

  it('permite acceso a ADMIN en cualquier ruta', () => {
    const ctx = makeCtx('ADMIN');
    let nextCalled = false;
    authorize('INVERSOR', 'PROMOTOR', 'ADMIN')(ctx.req, ctx.res, () => { nextCalled = true; });
    assert.ok(nextCalled);
  });
});
