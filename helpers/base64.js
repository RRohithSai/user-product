// helpers/base64.js

// Encode a string to Base64
const encode = (str) => {
  return Buffer.from(str, "utf-8").toString("base64");
};

// Decode a Base64 string
const decode = (base64Str) => {
  return Buffer.from(base64Str, "base64").toString("utf-8");
};

module.exports = { encode, decode };
