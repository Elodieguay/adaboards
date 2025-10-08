
import type { CreateUserDto, AuthResponse, LoginUserDto} from '@trello/dtos';
import { api } from './apiClient';


export async function createUser(payload: CreateUserDto) {
  return api.post('auth/register', { json: payload }).json<AuthResponse>();
}

export async function loginUser(payload: LoginUserDto) {
  return api.post('auth/login', { json: payload }).json<AuthResponse>();
}

export const meReq = () =>
  api.get('auth/me').json<{ userId: string; email: string; fullname: string }>();

export const logoutReq = () =>
  api.post('auth/logout').json<{ ok: true }>();

// export async function createUser(
//     payload: CreateUserDto
// ): Promise<AuthResponse> {

//     try {
//         const url = `${config.apiUrl}/auth/register`;

//         const response = (await ky
//             .post(url, { json: payload })
//             .json()) as AuthResponse;

//         return response;
//     } catch (error) {
//         console.error('error registering user', error);
//         throw error;
//     }
// }

// // // la fonction permet de connecter un utilisateur
// export async function loginUser(
//     payload: LoginUserDto
// ): Promise<AuthResponse> {
//     try {
//         const url = `${config.apiUrl}/auth/login`;

//         const response = (await ky
//             .post(url, { json: payload })
//             .json()) as AuthResponse;

//         return response;
//     } catch (error) {
//         console.error('error registering user', error);
//         throw error;
//     }
// }