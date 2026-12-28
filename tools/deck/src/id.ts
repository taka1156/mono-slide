const alphabet =
  "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

export const idLength = 21;

export const idPattern = /^[A-Za-z0-9_-]{21}$/;

export const createId = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(idLength));
  let id = "";
  for (const byte of bytes) {
    id += alphabet[byte & 63];
  }
  return id;
};
