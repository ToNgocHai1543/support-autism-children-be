"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const globalPrefix = 'api';
    app.setGlobalPrefix(globalPrefix);
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'media_emotion'), {
        prefix: '/media_emotion',
    });
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'media_question'), {
        prefix: '/media_question',
    });
    app.enableCors({
        origin: 'http://localhost:8080',
        credentials: true,
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('HMI Project')
        .setDescription('API Description for HMI Project')
        .setVersion('1.0')
        .addTag('hmi')
        .build();
    const documentFactory = () => swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('swagger', app, documentFactory);
    const port = process.env.PORT || 3000;
    await app.listen(port, '0.0.0.0');
    common_1.Logger.log(`Application is running on: http://localhost:${port}/${globalPrefix}`);
    common_1.Logger.log(`Swagger available at: http://localhost:${port}/swagger`);
}
void bootstrap();
//# sourceMappingURL=main.js.map