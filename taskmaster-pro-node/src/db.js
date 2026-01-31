const knex = require("knex");

const db = knex({
  client: "sqlite3",
  connection: {
    filename: "./db.sqlite3"
  },
  useNullAsDefault: true
});

// Crear tabla si no existe
db.schema.hasTable("tasks").then(exists => {
  if (!exists) {
    return db.schema.createTable("tasks", table => {
      table.increments("id").primary();
      table.string("title").notNullable();
      table.string("description");
      table.string("status").defaultTo("pending");
      table.timestamp("created_at").defaultTo(db.fn.now());
    });
  }
});

module.exports = db;
