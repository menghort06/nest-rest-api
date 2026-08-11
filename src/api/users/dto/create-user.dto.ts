import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { CreateAddressDto } from "src/api/users/dto/create-address.dto";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ValidateNested()
    @Type(() => CreateAddressDto)
    @IsNotEmpty()
    address: CreateAddressDto;
}
