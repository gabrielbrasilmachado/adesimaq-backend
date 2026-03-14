import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { Product } from '../../product/entities/product.entity'

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index('uq_categories_name', { unique: true })
  @Column({ type: 'varchar', length: 255 })
  name!: string

  @OneToMany(() => Product, (product) => product.category)
  products!: Relation<Product[]>
}
