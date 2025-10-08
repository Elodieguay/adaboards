export interface CreateUserDto {
    fullname: string;
    email: string;
    password: string;
}
export interface LoginUserDto {
    email: string;
    password: string;
}
export interface AuthResponse {
    token: string;
    email: string;
    fullname: string;
}
