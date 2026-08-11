import { RouterModule } from "@nestjs/core";
import { UsersModule } from "./users/users.module";
import { Module } from '@nestjs/common';
import { ItemsModule } from "./items/items.module";
import { CategoriesModule } from './categories/categories.module';
import { CustomersModule } from './customers/customers.module';
import { ProductsModule } from './products/products.module';
import { OrderModule } from './order/order.module';

// api.module.ts  (a "grouping" module, not the root)
@Module({
  imports: [
    ItemsModule,
    UsersModule,
    CategoriesModule,
    CustomersModule,
    RouterModule.register([
      {
        path: 'api/v1',
        children: [
          {
            path: 'items', module: ItemsModule
          },
          { 
            path: 'users', module: UsersModule 
          },
          {
            path: 'categories', module: CategoriesModule
          },
          {
            path: 'customers', module: CustomersModule
          },
          {
            path: 'products', module: ProductsModule
          },
          {
            path: 'orders', module: OrderModule
          }
        ],
      },
    ]),
    ProductsModule,
    OrderModule,
  ],
})
export class ApiModule {}