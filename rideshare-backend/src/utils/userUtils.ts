import { AppDataSource } from "../../ormconfig";
import { User } from "../entities/User";

type UserInput = {
  email: string;
  password: string;
  phoneNumber: string;
  address: string;
  zipcode: string;
};

export const saveUser = async (input: UserInput) => {
  const userRepo = AppDataSource.getRepository(User);

  // Create new user instance
  const user = userRepo.create({
    email: input.email,
    password: input.password,
    phoneNumber: input.phoneNumber,
    address: input.address,
    zipcode: input.zipcode,
  });

  // Save to DB
  const savedUser = await userRepo.save(user);

  return {
    id: savedUser.id,
    email: savedUser.email,
    phoneNumber: savedUser.phoneNumber,
    address: savedUser.address,
    zipcode: savedUser.zipcode,
  };
};