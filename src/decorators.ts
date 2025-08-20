// Декоратор для додавання часової мітки
export function withTimestamp(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (message: string) {
    const now = new Date();
    const timestamp = `[${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
      now.getHours()
    ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(
      now.getSeconds()
    ).padStart(2, "0")}]`;
    message = `${timestamp} ${message}`;
    return originalMethod.call(this, message);
  };
}

// Декоратор для перетворення повідомлення у верхній регістр
export function uppercase(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (message: string) {
    message = message.toUpperCase();
    return originalMethod.call(this, message);
  };
}
