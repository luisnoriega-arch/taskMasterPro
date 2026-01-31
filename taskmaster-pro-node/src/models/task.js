const db = require("../db");

const Task = {
  getAll: (status) => {
    let query = db("tasks");
    if (status) query = query.where({ status });
    return query;
  },
  getById: (id) => db("tasks").where({ id }).first(),
  create: (task) => db("tasks").insert(task).returning("*"),
  update: (id, task) => db("tasks").where({ id }).update(task).returning("*"),
  delete: (id) => db("tasks").where({ id }).del()
};

module.exports = Task;
