import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm'
import { ProductAddon } from './product-addon.entity'

@Entity('product_addon_images')
export class ProductAddonImage {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'product_addon_id', type: 'uuid' })
  productAddonId!: string

  @Column({ type: 'text' })
  url!: string

  @ManyToOne(() => ProductAddon, (productAddon) => productAddon.images)
  @JoinColumn({ name: 'product_addon_id' })
  productAddon!: Relation<ProductAddon>
}
