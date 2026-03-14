import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { OrderItemAddon } from '../../order/entities/order-item-addon.entity'
import { Product } from './product.entity'
import { ProductAddonImage } from './product-addon-image.entity'

@Entity('product_addons')
export class ProductAddon {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'product_id', type: 'uuid' })
  productId!: string

  @Column({ type: 'varchar', length: 255 })
  name!: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: string

  @ManyToOne(() => Product, (product) => product.addons)
  @JoinColumn({ name: 'product_id' })
  product!: Relation<Product>

  @OneToMany(
    () => ProductAddonImage,
    (productAddonImage) => productAddonImage.productAddon
  )
  images!: Relation<ProductAddonImage[]>

  @OneToMany(
    () => OrderItemAddon,
    (orderItemAddon) => orderItemAddon.productAddon
  )
  orderItemAddons!: Relation<OrderItemAddon[]>
}
