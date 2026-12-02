# support repo for BED Oct26 at Ngee Ann Polytechnic

Use this to help kick-start a development environment for your class; or just use the files under `support_files/`

## Usage

### Kick-start Development environment

1. _(optional)_ customize the login password for SQL Server in `.devcontainer/.env` (refer to `.devcontainer/.env.sample` for help)
1. seed the database: run `/NP_BED_starter/seed_database.sh` at the terminal
1. install dependencies to the `node_modules/` folder: run `npm install` at the terminal
1. test that your database is connected up properly: `node test_db_connection.js`

### `support_files/*`

`support_files/` contains a number of support files:
- `NPBookstore_Setup.sql`: SQL file used by `/NP_BED_starter/seed_database.sh` to create the `NPBookstore` database, and seed it with initial seed data
- `s6-reset.sql`
- `s6-checkpoints.postman_collection.json`: Postman collection for testing your code
- `Bruno_collection/`: the equivalent of `s6-checkpoints.postman_collection.json`, but for [Bruno](https://www.usebruno.com)