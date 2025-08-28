import { DataSource } from "typeorm";
import { User } from "./src/entities/User";
import { Property } from "./src/entities/Property";
import { PropertyImage } from "./src/entities/PropertyImage";
// import { Driver } from "./src/entities/Driver";
// import { Ride } from "./src/entities/Ride";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "123",
  database: "rideshare",
  synchronize: true,   // ⚠️ dev only, auto-creates tables
  logging: true,
  entities: [User , Property , PropertyImage],
  migrations: [],
  subscribers: [],
});
