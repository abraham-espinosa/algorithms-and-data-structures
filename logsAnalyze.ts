// 1) count http errors
const logs1: string[] = [
  "2026-11-14T10:00:00Z 200 /health",
  "2026-11-14T10:01:00Z 500 /api/users",
  "2026-11-14T10:02:00Z 404 /api/products",
  "2026-11-14T10:03:00Z 200 /api/users",
  "2026-11-14T10:04:00Z 500 /api/orders",
  "2026-11-14T10:05:00Z 403 /admin",
  "2026-11-14T10:06:00Z 404 /api/users"
];

function countHttpErrors(logs: string[]): Record<number, number> {
  const resultado: Record<number, number> = {};
  for (const log of logs) {
    const logSplited: string[] = log.split(" ");
    const statusCode = Number(logSplited[1]);
    let isStatusValid: boolean = statusCode >= 400 && statusCode <= 599;
    if (!isStatusValid) continue;
    if (statusCode in resultado) {
      resultado[statusCode] += 1;
    } else {
      resultado[statusCode] = 1;
    }
  }
  return resultado;
}

// 2) analyze service logs
const logs = [
  "2026-10-28T10:00:01 auth-service 200 120",
  "2026-10-28T10:00:02 payment-service 500 340",
  "2026-10-28T10:00:03 auth-service 503 90",
  "2026-10-28T10:00:04 catalog-service 200 45",
  "2026-10-28T10:00:05 payment-service 500 410",
  "2026-10-28T10:00:06 auth-service 200 130"
];

type ServiceReport = {
  serviceName: string;
  errorCount: number;
  errorRate: number;
};

function analyzeServiceLogs(logs: string[]): ServiceReport[] {
  const hashLog = new Map<string, [number, number]>();
  for (const log of logs) {
    const splitLog: string[] = log.split(" ");
    const serviceName: string = splitLog[1];
    const statusCode: number = Number(splitLog[2]);
    const isErrorCode = statusCode >= 500;
    let errorCount: number = isErrorCode ? 1 : 0;
    let totalCount: number = 1;
    if (hashLog.has(serviceName)) {
      const serviceCounting: [number, number] = hashLog.get(serviceName)!;
      errorCount = serviceCounting[0];
      if (isErrorCode) errorCount++;
      totalCount = serviceCounting[1] + 1;
    }
    hashLog.set(serviceName, [errorCount, totalCount]);
  }
  const result: ServiceReport[] = [];
  for (const [serviceName, counts] of hashLog) {
    if (counts[0] === 0) {
      continue;
    }
    result.push({
      serviceName: serviceName,
      errorCount: counts[0],
      errorRate: counts[0] / counts[1]
    })
  }

  return result.sort((a, b) => b.errorCount - a.errorCount);
}

// 3) get down servers
type ServerEvent = {
  server: string,
  timestamp: number,
  status: "UP" | "DOWN"
}

function getDownServers(events: ServerEvent[]): string[] {
  const previousServers = new Map<string, [number, "UP" | "DOWN"]>();
  for (const event of events) {
    const previousServer: [number, "UP" | "DOWN"] | undefined = previousServers.get(event.server);
    const eventToInsert: ServerEvent = {
      server: event.server,
      timestamp: event.timestamp,
      status: event.status
    };
    if (previousServer && previousServer[0] > event.timestamp) {
      eventToInsert.timestamp = previousServer[0];
      eventToInsert.status = previousServer[1];
    }
    previousServers.set(eventToInsert.server, [eventToInsert.timestamp, eventToInsert.status]);
  }
  const downServers: string[] = [];
  for (const [server, properties] of previousServers) {
    if (properties[1] === "DOWN") {
      downServers.push(server);
    }
  }
  return downServers.sort((a, b) => a.localeCompare(b));
}
