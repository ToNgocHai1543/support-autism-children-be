import { ApiProperty } from '@nestjs/swagger';

export class SignUpDto {
  @ApiProperty({
    example: 'Nguyen Van A',
    description: 'Tên hiển thị của người dùng',
  })
  username: string;
  
  @ApiProperty({
    example: 'user@example.com',
    description: 'Địa chỉ email của người dùng (duy nhất)',
  })
  email: string;

  @ApiProperty({
    example: '123456',
    description: 'Mật khẩu tài khoản, sẽ được hash trước khi lưu',
  })
  password: string;

  @ApiProperty({
    example: '2005-06-08',
    description: 'Ngày sinh của người dùng',
    required: false,
    type: String,
  })
  birthDate?: string;
}

export class SignInDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'Email đăng nhập',
  })
  email: string;

  @ApiProperty({
    example: '123456',
    description: 'Mật khẩu đăng nhập',
  })
  password: string;
}

export class RefreshTokenDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Refresh token để xin lại access token',
  })
  refreshToken: string;
}
