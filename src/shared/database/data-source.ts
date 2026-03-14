import 'dotenv/config'
import { DataSource } from 'typeorm'
import { Address } from '../../modules/address/entities/address.entity'
import { Brand } from '../../modules/brand/entities/brand.entity'
import { Category } from '../../modules/category/entities/category.entity'
import { Client } from '../../modules/client/entities/client.entity'
import { Invoice } from '../../modules/order/entities/invoice.entity'
import { Order } from '../../modules/order/entities/order.entity'
import { OrderItemAddon } from '../../modules/order/entities/order-item-addon.entity'
import { OrderItem } from '../../modules/order/entities/order-item.entity'
import { Product } from '../../modules/product/entities/product.entity'
import { ProductAddonImage } from '../../modules/product/entities/product-addon-image.entity'
import { ProductAddon } from '../../modules/product/entities/product-addon.entity'
import { ProductImage } from '../../modules/product/entities/product-image.entity'
import { User } from '../../modules/user/entities/user.entity'

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'adesimaq',
  synchronize: false,
  logging: false,
  entities: [
    User,
    Client,
    Address,
    Category,
    Brand,
    Product,
    ProductImage,
    ProductAddon,
    ProductAddonImage,
    Order,
    OrderItem,
    OrderItemAddon,
    Invoice,
  ],
  migrations: [
    'src/shared/database/migrations/*.ts',
    'dist/shared/database/migrations/*.js',
  ],
})
