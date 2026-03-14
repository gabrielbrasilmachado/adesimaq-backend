import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm'
import { Address } from '../../address/entities/address.entity'
import { Order } from '../../order/entities/order.entity'

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ type: 'varchar', length: 255 })
  name!: string

  @Index('uq_clients_email', { unique: true })
  @Column({ type: 'varchar', length: 255 })
  email!: string

  @Index('uq_clients_document', { unique: true })
  @Column({ type: 'varchar', length: 30 })
  document!: string

  @Column({ name: 'document_type', type: 'varchar', length: 30 })
  documentType!: string

  @Column({ type: 'varchar', length: 20 })
  phone!: string

  @Column({
    name: 'state_registration',
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  stateRegistration!: string | null

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date

  @OneToMany(() => Address, (address) => address.client)
  addresses!: Relation<Address[]>

  @OneToMany(() => Order, (order) => order.client)
  orders!: Relation<Order[]>
}
