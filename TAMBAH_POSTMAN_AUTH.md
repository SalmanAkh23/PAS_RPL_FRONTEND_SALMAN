# Bagian Postman: Register & Login (JWT)

Gunakan base URL backend: **http://localhost:3000**

## 1) AUTH - Register
- **Method**: `POST`
- **URL**: `http://localhost:3000/api/auth/register`
- **Header**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "name": "Salman Student",
  "email": "salman@school.com",
  "password": "password123"
}
```

> Output register biasanya mengembalikan `{ token, user }` karena controller register mengembalikan `auth.login(u)`.

## 2) AUTH - Login (Get JWT Token)
- **Method**: `POST`
- **URL**: `http://localhost:3000/api/auth/login`
- **Header**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "email": "salman@school.com",
  "password": "password123"
}
```

> Output login biasanya mengembalikan `{ token, user }`. Ambil nilai **token**.

## 3) Cara pakai JWT (untuk endpoint tasks)
Pada request tasks (GET/POST/DELETE) tambahkan header:
- `Authorization: Bearer <PASTE_JWT_TOKEN_HERE>`

Contoh endpoint:
- `GET  http://localhost:3000/api/tasks`
- `POST http://localhost:3000/api/tasks` (body: `{ "title": "..." }`)
- `DELETE http://localhost:3000/api/tasks/:id`

---

# Kode JWT: taro di mana?

## JWT SIGN (dibuat saat login)
File: `backend-nestjs/src/auth/auth.service.ts`

```ts
async login(user:any){
  const payload = { sub: user.id, email: user.email, name: user.name }
  return { token: this.jwt.sign(payload), user: payload }
}
```

## JWT VERIFY (diverifikasi saat request protected)
File: `backend-nestjs/src/auth/jwt.strategy.ts`

```ts
super({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  ignoreExpiration: false,
  secretOrKey: process.env.JWT_SECRET || 'secret_salman_11rpl',
})

async validate(payload:any){
  return { id: payload.sub, email: payload.email, name: payload.name }
}
```

## Secret JWT dipakai di modul
File: `backend-nestjs/src/auth/auth.module.ts`

```ts
JwtModule.register({
  secret: process.env.JWT_SECRET || 'secret_salman_11rpl',
  signOptions: { expiresIn: '1d' },
})
```


