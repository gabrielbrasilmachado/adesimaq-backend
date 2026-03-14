import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { Product } from '../../product/entities/product.entity'
import { Order } from './order.entity'
import { OrderItemAddon } from './order-item-addon.entity'

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'order_id', type: 'uuid' })
  orderId!: string

  @Column({ name: 'product_id', type: 'uuid' })
  productId!: string

  @Column({ name: 'product_name', type: 'varchar', length: 255 })
  productName!: string

  @Column({ name: 'ncm', type: 'varchar', length: 20 })
  ncm!: string

  @Column({ type: 'int' })
  quantity!: number

  @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2 })
  unitPrice!: string

  @ManyToOne(() => Order, (order) => order.items)
  @JoinColumn({ name: 'order_id' })
  order!: Relation<Order>

  @ManyToOne(() => Product, (product) => product.orderItems)
  @JoinColumn({ name: 'product_id' })
  product!: Relation<Product>

  @OneToMany(() => OrderItemAddon, (orderItemAddon) => orderItemAddon.orderItem)
  addons!: Relation<OrderItemAddon[]>
}
