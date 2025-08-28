import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany,
  CreateDateColumn, UpdateDateColumn, Index
} from "typeorm";
import { User } from "./User";
import { PropertyImage } from "./PropertyImage";

export type PropertyType = "house" | "apartment" | "shop" | "office" | "land";
export type PropertyPurpose = "rent" | "sale";
export type PropertyStatus = "active" | "inactive" | "deleted";

@Entity()
export class Property {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (u) => u.properties, { eager: true })
  user!: User;

  @Column({ length: 150 })
  title!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ type: "enum", enum: ["house","apartment","shop","office","land"], default: "house" })
  property_type!: PropertyType;

  @Column({ type: "enum", enum: ["rent","sale"], default: "rent" })
  purpose!: PropertyPurpose;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  price!: string;

  @Column({ length: 10, default: "USD" })
  currency!: string;

  // address
  @Column({ nullable: true }) address_line?: string;
  @Index()
  @Column({ nullable: true }) city?: string;
  @Column({ nullable: true }) state?: string;
  @Column({ nullable: true }) country?: string;
  @Column({ nullable: true }) postal_code?: string;

  // geo
  @Index()
  @Column({ type: "decimal", precision: 10, scale: 8, nullable: true })
  latitude?: string;

  @Index()
  @Column({ type: "decimal", precision: 11, scale: 8, nullable: true })
  longitude?: string;

  // features
  @Column({ type: "int", nullable: true }) bedrooms?: number;
  @Column({ type: "int", nullable: true }) bathrooms?: number;
  @Column({ type: "int", nullable: true }) area_sqft?: number;
  @Column({ type: "boolean", default: false }) furnished!: boolean;
  @Column({ type: "date", nullable: true }) available_from?: string;

  @Column({ type: "enum", enum: ["active","inactive","deleted"], default: "active" })
  status!: PropertyStatus;

  @OneToMany(() => PropertyImage, (img: PropertyImage) => img.property, { cascade: true })
  images!: PropertyImage[];

  @CreateDateColumn() created_at!: Date;
  @UpdateDateColumn() updated_at!: Date;
}
