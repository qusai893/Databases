/* Additional cohesive Mini-Store schema & seed data (preserves PDF core tables untouched) */
(function (DBRef) {
  'use strict';

  var SCHEMA = {
    Categories: [
      { name: 'CategoryID', type: 'INT', pk: true, nullable: false },
      { name: 'CategoryName', type: 'VARCHAR(50)', unique: true, nullable: false },
      { name: 'Description', type: 'VARCHAR(100)', nullable: true }
    ],
    Products: [
      { name: 'ProductID', type: 'INT', pk: true, nullable: false },
      { name: 'ProductName', type: 'VARCHAR(60)', nullable: false },
      { name: 'CategoryID', type: 'INT', fk: 'Categories.CategoryID', nullable: true },
      { name: 'UnitPrice', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'Stock', type: 'INT', nullable: false }
    ],
    Customers: [
      { name: 'CustomerID', type: 'INT', pk: true, nullable: false },
      { name: 'FullName', type: 'VARCHAR(60)', nullable: false },
      { name: 'City', type: 'VARCHAR(40)', nullable: true },
      { name: 'Email', type: 'VARCHAR(80)', unique: true, nullable: true }
    ],
    Orders: [
      { name: 'OrderID', type: 'INT', pk: true, nullable: false },
      { name: 'CustomerID', type: 'INT', fk: 'Customers.CustomerID', nullable: false },
      { name: 'ProductID', type: 'INT', fk: 'Products.ProductID', nullable: false },
      { name: 'Qty', type: 'INT', nullable: false },
      { name: 'OrderDate', type: 'DATE', nullable: false }
    ]
  };

  var INITIAL_DATA = {
    Categories: [
      { CategoryID: 1, CategoryName: 'Laptops', Description: 'Portable computers' },
      { CategoryID: 2, CategoryName: 'Networking', Description: 'Routers and switches' },
      { CategoryID: 3, CategoryName: 'Storage', Description: 'SSD and HDD drives' },
      { CategoryID: 4, CategoryName: 'Accessories', Description: 'Unused empty category' }
    ],
    Products: [
      { ProductID: 101, ProductName: 'ProBook 14', CategoryID: 1, UnitPrice: 850, Stock: 12 },
      { ProductID: 102, ProductName: 'ThinkPad X1', CategoryID: 1, UnitPrice: 1200, Stock: 6 },
      { ProductID: 103, ProductName: 'WiFi6 Router', CategoryID: 2, UnitPrice: 110, Stock: 25 },
      { ProductID: 104, ProductName: 'Gigabit Switch', CategoryID: 2, UnitPrice: 75, Stock: 18 },
      { ProductID: 105, ProductName: 'NVMe SSD 1TB', CategoryID: 3, UnitPrice: 95, Stock: 30 },
      { ProductID: 106, ProductName: 'External HDD 2TB', CategoryID: 3, UnitPrice: 80, Stock: 14 },
      { ProductID: 107, ProductName: 'Draft Cable', CategoryID: null, UnitPrice: 15, Stock: 40 }
    ],
    Customers: [
      { CustomerID: 1, FullName: 'Ahmad Ali', City: 'Hama', Email: 'ahmad@example.local' },
      { CustomerID: 2, FullName: 'Lina Salem', City: 'Homs', Email: 'lina@example.local' },
      { CustomerID: 3, FullName: 'Rami Hassan', City: 'Damascus', Email: 'rami@example.local' },
      { CustomerID: 4, FullName: 'Nour Khaled', City: 'Hama', Email: 'nour@example.local' },
      { CustomerID: 5, FullName: 'Ziad Omar', City: 'Aleppo', Email: 'ziad@example.local' }
    ],
    Orders: [
      { OrderID: 5001, CustomerID: 1, ProductID: 101, Qty: 1, OrderDate: '2026-09-10' },
      { OrderID: 5002, CustomerID: 1, ProductID: 105, Qty: 2, OrderDate: '2026-09-12' },
      { OrderID: 5003, CustomerID: 2, ProductID: 103, Qty: 3, OrderDate: '2026-09-15' },
      { OrderID: 5004, CustomerID: 3, ProductID: 102, Qty: 1, OrderDate: '2026-09-20' },
      { OrderID: 5005, CustomerID: 4, ProductID: 104, Qty: 4, OrderDate: '2026-09-25' },
      { OrderID: 5006, CustomerID: 2, ProductID: 106, Qty: 1, OrderDate: '2026-10-02' }
    ]
  };

  DBRef.storeSeed = {
    SCHEMA: SCHEMA,
    INITIAL_DATA: INITIAL_DATA
  };
})(window.DBRef);
