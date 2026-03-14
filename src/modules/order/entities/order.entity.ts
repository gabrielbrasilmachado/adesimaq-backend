import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm'
import { Client } from '../../client/entities/client.entity'
import { Invoice } from './invoice.entity'
import { OrderItem } from './order-item.entity'

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ type: 'varchar', length: 50 })
  status!: string

  @Column({ name: 'client_id', type: 'uuid' })
  clientId!: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total!: string

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date

  @ManyToOne(() => Client, (client) => client.orders)
  @JoinColumn({ name: 'client_id' })
  client!: Relation<Client>

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  items!: Relation<OrderItem[]>

  @OneToOne(() => Invoice, (invoice) => invoice.order)
  invoice!: Relation<Invoice | null>
}
