import { NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
export declare class AuthMiddleware implements NestMiddleware {
    private jwt;
    constructor(jwt: JwtService);
    use(req: any, res: any, next: () => void): void;
}
