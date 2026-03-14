import { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialMigration20260314123000 implements MigrationInterface {
  name = 'InitialMigration20260314123000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')
    await queryRunner.query(
      `CREATE TYPE "public"."user_role" AS ENUM('admin', 'production')`
    )

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        "email" character varying(255) NOT NULL,
        "password" character varying(255) NOT NULL,
        "role" "public"."user_role" NOT NULL DEFAULT 'production',
        "status" character varying(50) NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_email" UNIQUE ("email")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "clients" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        "email" character varying(255) NOT NULL,
        "document" character varying(30) NOT NULL,
        "document_type" character varying(30) NOT NULL,
        "phone" character varying(20) NOT NULL,
        "state_registration" character varying(30),
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_clients_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_clients_email" UNIQUE ("email"),
        CONSTRAINT "UQ_clients_document" UNIQUE ("document")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        CONSTRAINT "PK_categories_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_categories_name" UNIQUE ("name")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "brands" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        CONSTRAINT "PK_brands_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_brands_name" UNIQUE ("name")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "addresses" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "zip_code" character varying(20) NOT NULL,
        "name" character varying(255) NOT NULL,
        "number" character varying(20) NOT NULL,
        "district" character varying(255) NOT NULL,
        "city" character varying(255) NOT NULL,
        "state" character varying(2) NOT NULL,
        "complement" character varying(255),
        "client_id" uuid NOT NULL,
        CONSTRAINT "PK_addresses_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_addresses_client_id" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "products" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        "description" text NOT NULL,
        "base_price" numeric(10,2) NOT NULL,
        "production_time" integer NOT NULL,
        "ncm" character varying(20) NOT NULL,
        "category_id" uuid NOT NULL,
        "brand_id" uuid NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_products_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_products_category_id" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION,
        CONSTRAINT "FK_products_brand_id" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "orders" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "status" character varying(50) NOT NULL,
        "client_id" uuid NOT NULL,
        "total" numeric(10,2) NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_orders_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_orders_client_id" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "product_images" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "product_id" uuid NOT NULL,
        "url" text NOT NULL,
        "is_primary" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_product_images_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_product_images_product_id" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "product_addons" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "product_id" uuid NOT NULL,
        "name" character varying(255) NOT NULL,
        "price" numeric(10,2) NOT NULL,
        CONSTRAINT "PK_product_addons_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_product_addons_product_id" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "order_items" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "order_id" uuid NOT NULL,
        "product_id" uuid NOT NULL,
        "product_name" character varying(255) NOT NULL,
        "ncm" character varying(20) NOT NULL,
        "quantity" integer NOT NULL,
        "unit_price" numeric(10,2) NOT NULL,
        CONSTRAINT "PK_order_items_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_order_items_order_id" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION,
        CONSTRAINT "FK_order_items_product_id" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "invoices" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "order_id" uuid NOT NULL,
        "number" integer NOT NULL,
        "series" integer NOT NULL,
        "access_key" character varying(255) NOT NULL,
        "status" character varying(50) NOT NULL,
        "issued_at" TIMESTAMP NOT NULL,
        "xml_url" text NOT NULL,
        "danfe_url" text NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_invoices_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_invoices_order_id" UNIQUE ("order_id"),
        CONSTRAINT "FK_invoices_order_id" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "product_addon_images" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "product_addon_id" uuid NOT NULL,
        "url" text NOT NULL,
        CONSTRAINT "PK_product_addon_images_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_product_addon_images_product_addon_id" FOREIGN KEY ("product_addon_id") REFERENCES "product_addons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "order_item_addons" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "order_item_id" uuid NOT NULL,
        "product_addon_id" uuid NOT NULL,
        "price" numeric(10,2) NOT NULL,
        CONSTRAINT "PK_order_item_addons_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_order_item_addons_order_item_id" FOREIGN KEY ("order_item_id") REFERENCES "order_items"("id") ON DELETE NO ACTION ON UPDATE NO ACTION,
        CONSTRAINT "FK_order_item_addons_product_addon_id" FOREIGN KEY ("product_addon_id") REFERENCES "product_addons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
      )
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "order_item_addons"`)
    await queryRunner.query(`DROP TABLE "product_addon_images"`)
    await queryRunner.query(`DROP TABLE "invoices"`)
    await queryRunner.query(`DROP TABLE "order_items"`)
    await queryRunner.query(`DROP TABLE "product_addons"`)
    await queryRunner.query(`DROP TABLE "product_images"`)
    await queryRunner.query(`DROP TABLE "orders"`)
    await queryRunner.query(`DROP TABLE "products"`)
    await queryRunner.query(`DROP TABLE "addresses"`)
    await queryRunner.query(`DROP TABLE "brands"`)
    await queryRunner.query(`DROP TABLE "categories"`)
    await queryRunner.query(`DROP TABLE "clients"`)
    await queryRunner.query(`DROP TABLE "users"`)
    await queryRunner.query(`DROP TYPE "public"."user_role"`)
  }
}
