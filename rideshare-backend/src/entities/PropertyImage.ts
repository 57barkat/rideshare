import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, Index } from "typeorm";
import { Property } from "./Property";

@Entity()
export class PropertyImage {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Property, (p) => p.images, { onDelete: "CASCADE" })
  property!: Property;

  @Column({ length: 500 })
  image_url!: string;

  @Index()
  @Column({ length: 255 })
  public_id!: string;  // Cloudinary public id (needed for delete)

  @Column({ type: "boolean", default: false })
  is_primary!: boolean;

  @CreateDateColumn()
  created_at!: Date;
}
