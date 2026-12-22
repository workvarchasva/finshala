import { allowedOrigins } from "../config/security.js";
import { AppError } from "../utils/app-error.js";

const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function verifySameOrigin(request, _response, next) {
  if (
    unsafeMethods.has(request.method) &&
    !allowedOrigins.includes(request.get("origin"))
  ) {
    next(
      new AppError(
        403,
        "ORIGIN_NOT_ALLOWED",
        "This request origin is not allowed.",
      ),
    );
    return;
  }

  next();
}
