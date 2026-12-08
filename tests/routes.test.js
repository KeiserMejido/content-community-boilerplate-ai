import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const HOST = "127.0.0.1";
const NEXT_BIN = path.resolve(process.cwd(), "node_modules/next/dist/bin/next");

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, HOST, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(
  url,
  serverProcess,
  stderrChunks,
  timeoutMs = 30000,
) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(
        `Next.js server exited prematurely with code ${serverProcess.exitCode}:\n${stderrChunks.join("")}`,
      );
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `Timed out waiting for Next.js server at ${url}:\n${stderrChunks.join("")}`,
  );
}

function killProcessGroup(pid, signal) {
  try {
    process.kill(-pid, signal);
  } catch {
    try {
      process.kill(pid, signal);
    } catch {
      // Process already exited.
    }
  }
}

function stopServer(serverProcess) {
  if (!serverProcess || serverProcess.exitCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      killProcessGroup(serverProcess.pid, "SIGKILL");
    }, 5000);

    serverProcess.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    killProcessGroup(serverProcess.pid, "SIGTERM");
  });
}

describe("Production server routes", () => {
  let serverProcess;
  let baseUrl;

  beforeAll(async () => {
    const port = await getAvailablePort();
    baseUrl = `http://${HOST}:${port}`;
    const stderrChunks = [];

    serverProcess = spawn(
      process.execPath,
      [NEXT_BIN, "start", "-H", HOST, "-p", String(port)],
      {
        stdio: ["ignore", "pipe", "pipe"],
        detached: true,
        env: { ...process.env, NODE_ENV: "production" },
      },
    );

    serverProcess.stderr.on("data", (chunk) => {
      stderrChunks.push(chunk.toString());
    });

    try {
      await waitForServer(baseUrl, serverProcess, stderrChunks);
    } catch (error) {
      await stopServer(serverProcess);
      throw error;
    }
  }, 35000);

  afterAll(async () => {
    await stopServer(serverProcess);
  });

  it('returns 200 on "/" and displays "em construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toMatch(/em construção/i);
  });

  it("returns 404 for a non-existent route", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
