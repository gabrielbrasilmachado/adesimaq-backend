import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm'
import { Order } from './order.entity'

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'order_id', type: 'uuid', unique: true })
  orderId!: string

  @Column({ type: 'int' })
  number!: number

  @Column({ type: 'int' })
  series!: number

  @Column({ name: 'access_key', type: 'varchar', length: 255 })
  accessKey!: string

  @Column({ type: 'varchar', length: 50 })
  status!: string

  @Column({ name: 'issued_at', type: 'timestamp' })
  issuedAt!: Date

  @Column({ name: 'xml_url', type: 'text' })
  xmlUrl!: string

  @Column({ name: 'danfe_url', type: 'text' })
  danfeUrl!: string

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date

  @OneToOne(() => Order, (order) => order.invoice)
  @JoinColumn({ name: 'order_id' })
  order!: Relation<Order>
}
