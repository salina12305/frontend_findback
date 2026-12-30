import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  Matches,
  MinLength,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";

export enum AccountType {
  Customer = "Customer",
  Owner = "Owner",
}

@ValidatorConstraint({ name: "matchesPassword", async: false })
class MatchesPasswordConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    const propertyName = args.constraints[0];
    const formValues = args.object as Record<string, unknown>;
    return propertyName !== undefined && value === formValues[propertyName];
  }

  defaultMessage() {
    return "Passwords do not match.";
  }
}

export class RegisterDto {
  @IsEnum(AccountType, { message: "Choose an account type." })
  accountType!: AccountType;

  @IsNotEmpty({ message: "Enter your full name." })
  @MinLength(2, { message: "Name must be at least 2 characters." })
  @Matches(/\S/, { message: "Enter your full name." })
  fullName!: string;

  @IsEmail({}, { message: "Enter a valid email address." })
  email!: string;

  @Matches(/^\+?[0-9\s().-]{7,20}$/, {
    message: "Enter a valid phone number.",
  })
  phoneNumber!: string;

  @IsNotEmpty({ message: "Create a password." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  password!: string;

  @IsNotEmpty({ message: "Confirm your password." })
  @Validate(MatchesPasswordConstraint, ["password"])
  confirmPassword!: string;
}