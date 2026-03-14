import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm'
import { Brand } from '../../brand/entities/brand.entity'
import { Category } from '../../category/entities/category.entity'
import { OrderItem } from '../../order/entities/order-item.entity'
import { ProductAddon } from './product-addon.entity'
import { ProductImage } from './product-image.entity'

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ type: 'varchar', length: 255 })
  name!: string

  @Column({ type: 'text' })
  description!: string

  @Column({ name: 'base_price', type: 'decimal', precision: 10, scale: 2 })
  basePrice!: string

  @Column({ name: 'production_time', type: 'int' })
  productionTime!: number

  @Column({ type: 'varchar', length: 20 })
  ncm!: string

  @Column({ name: 'category_id', type: 'uuid' })
  categoryId!: string

  @Column({ name: 'brand_id', type: 'uuid' })
  brandId!: string

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category!: Relation<Category>

  @ManyToOne(() => Brand, (brand) => brand.products)
  @JoinColumn({ name: 'brand_id' })
  brand!: Relation<Brand>

  @OneToMany(() => ProductImage, (productImage) => productImage.product)
  images!: Relation<ProductImage[]>

  @OneToMany(() => ProductAddon, (productAddon) => productAddon.product)
  addons!: Relation<ProductAddon[]>

  @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
  orderItems!: Relation<OrderItem[]>
}
