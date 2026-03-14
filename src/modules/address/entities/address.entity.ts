import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { Client } from '../../client/entities/client.entity'

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'zip_code', type: 'varchar', length: 20 })
  zipCode!: string

  @Column({ type: 'varchar', length: 255 })
  name!: string

  @Column({ type: 'varchar', length: 20 })
  number!: string

  @Column({ type: 'varchar', length: 255 })
  district!: string

  @Column({ type: 'varchar', length: 255 })
  city!: string

  @Column({ type: 'varchar', length: 2 })
  state!: string

  @Column({ type: 'varchar', length: 255, nullable: true })
  complement!: string | null

  @Column({ name: 'client_id', type: 'uuid' })
  clientId!: string

  @ManyToOne(() => Client, (client) => client.addresses)
  @JoinColumn({ name: 'client_id' })
  client!: Relation<Client>
}
