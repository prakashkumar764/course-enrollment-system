import { ApiProperty, PartialType } from '@nestjs/swagger';
import { TxCreateUserProfileDto } from './tx-create-user-profile.dto.ts';

export class TxUpdateUserProfileDto extends PartialType(
  TxCreateUserProfileDto,
) {
  @ApiProperty()
  id: number;
}
