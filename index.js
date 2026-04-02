// ES Module Syntax
import { get_encoding } from "tiktoken";

// CommonJS Syntax
// const { get_encoding } = require("tiktoken");

const tokens = get_encoding("gpt2").encode("Hello, world! This is the first text on tiktoken library by Teja.");

console.log(tokens);

