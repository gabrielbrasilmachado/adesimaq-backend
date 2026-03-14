import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { Product } from '../../product/entities/product.entity'

@Entity('brands')
export class Brand {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index('uq_brands_name', { unique: true })
  @Column({ type: 'varchar', length: 255 })
  name!: string

  @OneToMany(() => Product, (product) => product.brand)
  products!: Relation<Product[]>
}
