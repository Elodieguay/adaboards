export interface JwtUser {
    userId: string;
    email: string;
    fullname: string;
}
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
