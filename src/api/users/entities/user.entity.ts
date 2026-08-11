import { Address } from "src/api/users/entities/address.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')  // IMPORTANT: table name from the PostgreSQL
export class User {

    @PrimaryGeneratedColumn()
    user_id: number;
    
    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    address_id: number;

    @OneToOne(
        () => Address, 
        address => address.user,
        {
            cascade: true, // Enable cascading for related entities
        }
    )
    @JoinColumn({
        name: "address_id" // Specify the foreign key column name in the User table
    })
    address: Address;
}
