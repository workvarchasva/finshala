import { logFirestoreActivity } from "../resources/firestore-activity.js";
import {
  parseId,
  parseListQuery,
  validateFields,
} from "../resources/validation.js";
import { AppError } from "../utils/app-error.js";

export function createResourceController(definition, model) {
  const { label, fields, uniqueField } = definition;

  function notFound() {
    return new AppError(404, "RESOURCE_NOT_FOUND", `${label} not found.`);
  }

  function record(request, action, item) {
    return logFirestoreActivity({
      actorEmail: request.auth.user.email,
      action,
      entity: label,
      entityId: item.id,
      details: item.title ?? item.name ?? "",
    });
  }

  function build(request, existing) {
    const values = validateFields(fields, request.body);
    const extra = definition.prepare?.(values, {
      existing,
      actor: request.auth.user,
    });
    return { ...values, ...extra };
  }

  async function save(operation) {
    try {
      return await operation();
    } catch (error) {
      if (error.code === "23505" && uniqueField) {
        throw new AppError(409, "DUPLICATE_VALUE", uniqueField.message, [
          { field: uniqueField.name, message: uniqueField.message },
        ]);
      }
      throw error;
    }
  }

  return {
    async list(request, response) {
      response
        .status(200)
        .json({ data: await model.list(parseListQuery(request.query)) });
    },

    async get(request, response) {
      const item = await model.get(parseId(request.params.id));
      if (!item) throw notFound();
      response.status(200).json({ data: { item } });
    },

    async create(request, response) {
      const item = await save(() => model.create(build(request, null)));
      await record(request, "create", item);
      response.status(201).json({ data: { item } });
    },

    async update(request, response) {
      const id = parseId(request.params.id);
      const existing = await model.get(id);
      if (!existing) throw notFound();
      const item = await save(() => model.update(id, build(request, existing)));
      await record(request, "update", item);
      response.status(200).json({ data: { item } });
    },

    async remove(request, response) {
      const id = parseId(request.params.id);
      const item = await model.get(id);
      if (!item || !(await model.remove(id))) throw notFound();
      await record(request, "delete", item);
      response.status(200).json({ data: { message: `${label} deleted.` } });
    },
  };
}
