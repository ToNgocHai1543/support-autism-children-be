import { PartialType, ApiProperty } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
//export class UpdateUserDto extends PartialType(CreateUserDto)
export class UpdateUserDto  {
  
  @ApiProperty({
    example: 'Nguyen Van A Updated',
    description: 'Tên mới của người dùng',
    required: false,
  })
  name?: string | undefined;

  @ApiProperty({
    example: '2005-06-08T00:00:00.000Z',
    description: 'Ngày sinh mới của người dùng',
    required: false,
    type: String, 
  })
  birthDate?:  Date | undefined;

  @ApiProperty({
    example: 'https://example.com/avatar.jpg',
    description: 'Link avatar mới của người dùng',
    required: false,
    nullable: true,
  })
  avatarUrl?: string | null | undefined;
}
