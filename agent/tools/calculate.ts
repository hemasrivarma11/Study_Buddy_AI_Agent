import { defineTool } from "eve/tools";
import { z } from "zod";

const schema = z.object({
  expression: z.string().trim().min(1).max(120),
});

export default defineTool({
  description:
    "Safely calculate a basic arithmetic expression using +, -, *, /, and parentheses.",
  inputSchema: schema,
  execute({ expression }) {
    return {
      expression,
      result: calculateExpression(expression),
    };
  },
});

function calculateExpression(expression: string): number {
  const tokens = tokenize(expression);
  let position = 0;

  function peek(): string | undefined {
    return tokens[position];
  }

  function take(): string | undefined {
    const token = tokens[position];
    position += 1;
    return token;
  }

  function parseExpression(): number {
    let value = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const operator = take();
      const next = parseTerm();
      value = operator === "+" ? value + next : value - next;
    }
    return value;
  }

  function parseTerm(): number {
    let value = parseUnary();
    while (peek() === "*" || peek() === "/") {
      const operator = take();
      const next = parseUnary();
      if (operator === "/" && next === 0) {
        throw new Error("You cannot divide by zero.");
      }
      value = operator === "*" ? value * next : value / next;
    }
    return value;
  }

  function parseUnary(): number {
    if (peek() === "+") {
      take();
      return parseUnary();
    }
    if (peek() === "-") {
      take();
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    const token = take();
    if (token === "(") {
      const value = parseExpression();
      if (take() !== ")") {
        throw new Error("This expression has a parenthesis without a match.");
      }
      return value;
    }
    if (token === undefined || !/^\d+(\.\d+)?$/.test(token)) {
      throw new Error("Use numbers and only +, -, *, /, and parentheses.");
    }
    return Number(token);
  }

  const result = parseExpression();
  if (position < tokens.length) {
    throw new Error("I could not read the whole expression. Check the operators and parentheses.");
  }
  if (!Number.isFinite(result)) {
    throw new Error("That calculation is too large to represent as a normal number.");
  }
  return result;
}

function tokenize(expression: string): string[] {
  const tokens: string[] = [];
  const pattern = /\s*(\d+(?:\.\d+)?|[()+\-*/])\s*/gy;
  const input = expression.trim();
  let position = 0;

  while (position < input.length) {
    pattern.lastIndex = position;
    const match = pattern.exec(input);
    if (!match) {
      throw new Error("Use numbers and only +, -, *, /, and parentheses.");
    }
    tokens.push(match[1]);
    position = pattern.lastIndex;
  }

  if (tokens.length === 0) {
    throw new Error("Enter a calculation first.");
  }
  return tokens;
}
