import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'Email của người dùng (duy nhất trong hệ thống)',
  })
  email: string;

  @ApiProperty({
    example: '123456',
    description: 'Mật khẩu người dùng. Sẽ được hash trước khi lưu.',
  })
  password: string;

  @ApiProperty({
    example: 'Nguyen Van A',
    description: 'Tên hiển thị của người dùng',
  })
  name: string;
}
