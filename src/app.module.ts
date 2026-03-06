import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { QuestionModule } from './question/question.module';
import { AuthMiddleware } from './middleware/auth.middleware';
import { LevelModule } from './level/level.module';
import { QuizModule } from './quiz/quiz.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path'; 
@Module({
  imports: [
    UsersModule,
    PrismaModule,
    AuthModule,
    QuestionModule,
    LevelModule,
    QuizModule,
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'media_question'),
      serveRoot: '/media_question',
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'media_emotion'),
      serveRoot: '/media_emotion',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
// export class AppModule {}

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(AuthMiddleware)
    .exclude("auth/(.*)")
    .forRoutes('*');
  }
}
