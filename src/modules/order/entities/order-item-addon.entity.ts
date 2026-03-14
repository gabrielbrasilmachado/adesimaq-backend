import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { ProductAddon } from '../../product/entities/product-addon.entity'
import { OrderItem } from './order-item.entity'

@Entity('order_item_addons')
export class OrderItemAddon {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'order_item_id', type: 'uuid' })
  orderItemId!: string

  @Column({ name: 'product_addon_id', type: 'uuid' })
  productAddonId!: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: string

  @ManyToOne(() => OrderItem, (orderItem) => orderItem.addons)
  @JoinColumn({ name: 'order_item_id' })
  orderItem!: Relation<OrderItem>

  @ManyToOne(() => ProductAddon, (productAddon) => productAddon.orderItemAddons)
  @JoinColumn({ name: 'product_addon_id' })
  productAddon!: Relation<ProductAddon>
}
