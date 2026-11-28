# NairobiBites

Built with Agent Bera on BERAHOST from the prompt:

> A management app for my restaurant Nairobi Bites in Nairobi. Customers place orders: each order has a customer name, table number, the dishes ordered, a total in KSh, and a status that moves from pending to preparing to served to paid. Staff need to list all orders, create a new order, view one order, update an order's status, and delete an order. The web page shows our menu (Ugali and Sukuma Wiki KSh 350, Beef Pilau KSh 450, Nyama Choma KSh 800, Chips Masala KSh 300), a form to add a new order, and the live list of orders with their statuses. Clean modern design with warm restaurant colours.

## API

- `GET /api/health`
- `GET /api/orders`
- `POST /api/orders`
- `GET /api/orders/1`
- `PATCH /api/orders/1`
- `DELETE /api/orders/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
