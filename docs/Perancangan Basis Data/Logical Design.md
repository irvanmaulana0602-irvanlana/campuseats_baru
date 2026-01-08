---
sidebar_position: 3
---



- **Tabel**: users

1. user_id (PK, INT AUTO_INCREMENT)

2. role (ENUM('student','vendor','admin'))

3. email (VARCHAR(100) UNIQUE)

4. phone (VARCHAR(15))

5. created_at (TIMESTAMP)
___

- **Tabel**: vendors (specialization of users)

1. vendor_id (PK, FK ke users.user_id)

2. vendor_name (VARCHAR(100))

3. location (VARCHAR(200))

4. open_hours (VARCHAR(50))
___

- **Tabel**: menus

1. menu_id (PK, INT AUTO_INCREMENT)

2. vendor_id (FK ke vendors.vendor_id)

3. name (VARCHAR(100))

4. description (TEXT)

5. price (DECIMAL(10,2))

6. category (VARCHAR(50))

7. stock (INT)

8. is_available (BOOLEAN)
___

- **Tabel**: orders

1. order_id (PK, INT AUTO_INCREMENT)

2. student_id (FK ke users.user_id)

3. vendor_id (FK ke vendors.vendor_id)

4. total_price (DECIMAL(10,2))

5. status (ENUM('cart','pending','paid','processing','ready','completed','cancelled'))

6. order_date (TIMESTAMP)
___

- **Tabel**: order_items

1. order_item_id (PK, INT AUTO_INCREMENT)

2. order_id (FK ke orders.order_id)

3. menu_id (FK ke menus.menu_id)

4. quantity (INT)

5. subtotal (DECIMAL(10,2))
___

- **Tabel**: payments

1. payment_id (PK, INT AUTO_INCREMENT)

2. order_id (FK ke orders.order_id)

3. method (ENUM('qris','ovo','dana','bank_transfer'))

4. amount (DECIMAL(10,2))

5. status (ENUM('pending','success','failed'))

6. payment_date (TIMESTAMP)
___